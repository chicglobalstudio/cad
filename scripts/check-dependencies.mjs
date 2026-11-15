/*
 * Compares dependencies in config/dependencies.yaml with available releases on
 * the npm registry. Takes a cooldown period into account to guard against
 * supply chain attacks.
 *
 * Usage:
 *   node scripts/check-dependencies.mjs                 # report only
 *   node scripts/check-dependencies.mjs --update        # apply updates that passed the cooldown
 *   node scripts/check-dependencies.mjs --days 14       # override the cooldown period
 *   node scripts/check-dependencies.mjs --skip-major    # never propose/apply breaking updates
 *   node scripts/check-dependencies.mjs --only chai,mocha
 *
 * Notes:
 *  - @freesewing/* packages are ignored.
 *  - The YAML file is updated with a line-based rewrite, so anchors (&foo),
 *    aliases (*foo), comments, quoting style, and ordering are all preserved.
 *  - Only exact versions (x.y.z) are checked. Ranges such as "^19.0.0" are
 *    reported as "not pinned" and never touched.
 *  - Only versions that are tagged `latest` or lower are considered, and
 *    pre-releases and deprecated versions are always skipped.
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

/*
 * Configuration
 */
const COOLDOWN_DAYS = 5
const CONCURRENCY = 8
const IGNORE = [/^@freesewing\//]
const DEFAULT_FILE = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'config',
  'dependencies.yaml'
)
const DAY = 24 * 60 * 60 * 1000

/*
 * CLI arguments
 */
const { values: args } = parseArgs({
  options: {
    update: { type: 'boolean', short: 'u', default: false },
    days: { type: 'string', short: 'd', default: String(COOLDOWN_DAYS) },
    'skip-major': { type: 'boolean', default: false },
    only: { type: 'string' },
    file: { type: 'string', default: DEFAULT_FILE },
    registry: {
      type: 'string',
      default: process.env.npm_config_registry || 'https://registry.npmjs.org',
    },
    help: { type: 'boolean', short: 'h', default: false },
  },
})

if (args.help) {
  console.log(`
Usage: node check-dependencies.mjs [options]

  -u, --update         Write updates that passed the cooldown to the YAML file
  -d, --days <n>       Cooldown in days before a release is eligible (default: ${COOLDOWN_DAYS})
      --skip-major     Ignore breaking updates (major, or minor when on 0.x)
      --only <a,b>     Only check these packages
      --file <path>    Path to dependencies.yaml (default: config/dependencies.yaml)
      --registry <url> npm registry to query (default: $npm_config_registry or registry.npmjs.org)
  -h, --help           Show this help
`)
  process.exit(0)
}

const cooldown = Number(args.days)
if (!Number.isFinite(cooldown) || cooldown < 0) {
  console.error(`Invalid value for --days: ${args.days}`)
  process.exit(2)
}
const only = args.only ? new Set(args.only.split(',').map((s) => s.trim())) : null
const registry = args.registry.replace(/\/+$/, '')

/*
 * Terminal colours (disabled when not a TTY or when NO_COLOR is set)
 */
const useColor = process.stdout.isTTY && !process.env.NO_COLOR
const paint = (code) => (s) => (useColor ? `\x1b[${code}m${s}\x1b[0m` : String(s))
const c = {
  bold: paint(1),
  dim: paint(2),
  red: paint(31),
  green: paint(32),
  yellow: paint(33),
  blue: paint(34),
  magenta: paint(35),
  cyan: paint(36),
}
const stripAnsi = (s) => String(s).replace(/\x1b\[[0-9;]*m/g, '')

/*
 * Minimal semver helpers (avoids adding a dependency to this script)
 */
const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/
function parseSemver(v) {
  const m = SEMVER.exec(v)
  if (!m) return null
  return { major: +m[1], minor: +m[2], patch: +m[3], pre: m[4] ? m[4].split('.') : null }
}
function compareSemver(a, b) {
  const pa = typeof a === 'string' ? parseSemver(a) : a
  const pb = typeof b === 'string' ? parseSemver(b) : b
  for (const k of ['major', 'minor', 'patch']) if (pa[k] !== pb[k]) return pa[k] - pb[k]
  if (!pa.pre && !pb.pre) return 0
  if (!pa.pre) return 1
  if (!pb.pre) return -1
  for (let i = 0; i < Math.max(pa.pre.length, pb.pre.length); i++) {
    const x = pa.pre[i]
    const y = pb.pre[i]
    if (x === undefined) return -1
    if (y === undefined) return 1
    const nx = /^\d+$/.test(x)
    const ny = /^\d+$/.test(y)
    if (nx && ny && +x !== +y) return +x - +y
    if (nx !== ny) return nx ? -1 : 1
    if (x !== y) return x < y ? -1 : 1
  }
  return 0
}
function bumpType(from, to) {
  const a = parseSemver(from)
  const b = parseSemver(to)
  if (a.major !== b.major) return 'major'
  if (a.minor !== b.minor) return a.major === 0 ? 'major' : 'minor' // 0.x minor bumps are breaking
  if (a.patch !== b.patch) return a.major === 0 && a.minor === 0 ? 'major' : 'patch'
  return 'prerelease'
}

/*
 * Parse the YAML file line by line so we can rewrite it without losing
 * anchors, aliases, or comments.
 *
 * Matches lines like:
 *   'mocha': &mocha '12.0.3'
 *   lodash: &lodash "4.18.1"
 *   "highlight.js": "11.12.0"
 *   rehype-format: 5.0.1
 * and skips aliases (*foo), section keys (peer:, dev:, _:), and comments.
 */
const DEP_LINE =
  /^(?<indent>\s+)(?<kq>['"]?)(?<name>[^'"\s:#][^'"\s]*?)\k<kq>:(?<sep>\s+)(?<anchor>&[\w-]+\s+)?(?<vq>['"]?)(?<version>[^'"\s#*&][^'"\s#]*)\k<vq>(?<rest>\s*(?:#.*)?)$/
const SECTION_LINE = /^([^\s#][^:]*):\s*(?:#.*)?$/

function findDependencies(lines) {
  const found = []
  let section = null
  lines.forEach((line, index) => {
    const s = SECTION_LINE.exec(line)
    if (s) {
      section = s[1].replace(/^['"]|['"]$/g, '')
      return
    }
    const m = DEP_LINE.exec(line)
    if (!m) return
    const { name } = m.groups
    if (IGNORE.some((re) => re.test(name))) return
    if (only && !only.has(name)) return
    found.push({ ...m.groups, index, section })
  })
  return found
}

/*
 * Registry access
 */
async function fetchPackument(name) {
  const url = `${registry}/${name.replace('/', '%2f')}`
  const res = await fetch(url, { headers: { accept: 'application/json' } })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json()
}

async function pool(items, size, fn) {
  const results = new Array(items.length)
  let next = 0
  const worker = async () => {
    while (next < items.length) {
      const i = next++
      results[i] = await fn(items[i], i)
    }
  }
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, worker))
  return results
}

const ageInDays = (iso, now) => (iso ? Math.floor((now - new Date(iso).getTime()) / DAY) : null)

/*
 * Work out what (if anything) we can upgrade to
 */
function analyze(name, current, doc, now) {
  const result = { name, current }
  const latest = doc['dist-tags']?.latest
  result.latest = latest
  result.latestAge = ageInDays(doc.time?.[latest], now)

  if (!parseSemver(current)) return { ...result, status: 'unpinned' }
  if (!latest || !parseSemver(latest)) return { ...result, status: 'error', error: 'no latest tag' }
  if (!doc.versions?.[current]) result.warning = 'current version not found on registry'
  if (doc.versions?.[current]?.deprecated) result.warning = 'current version is deprecated'
  if (compareSemver(current, latest) >= 0) return { ...result, status: 'current' }

  // Every stable, non-deprecated version newer than ours, up to `latest`
  const newer = Object.keys(doc.versions || {})
    .map((v) => ({ v, p: parseSemver(v) }))
    .filter(({ p }) => p && !p.pre)
    .filter(({ v }) => compareSemver(v, current) > 0 && compareSemver(v, latest) <= 0)
    .filter(({ v }) => !doc.versions[v].deprecated)
  const candidates = newer
    .filter(({ v }) => !args['skip-major'] || bumpType(current, v) !== 'major')
    .map(({ v }) => ({ v, age: ageInDays(doc.time?.[v], now) }))
    .sort((a, b) => compareSemver(b.v, a.v))

  if (candidates.length === 0) {
    return newer.length
      ? { ...result, status: 'major-skipped', bump: 'major' }
      : { ...result, status: 'current' }
  }

  const eligible = candidates.find((x) => x.age !== null && x.age >= cooldown)
  result.newest = candidates[0]
  if (eligible) {
    result.target = eligible.v
    result.targetAge = eligible.age
    result.bump = bumpType(current, eligible.v)
    result.status = eligible.v === candidates[0].v ? 'ready' : 'partial'
  } else {
    result.status = 'cooling'
    result.bump = bumpType(current, candidates[0].v)
    result.daysLeft = cooldown - candidates[0].age
  }
  return result
}

/*
 * Output
 */
function table(rows, headers) {
  const widths = headers.map((h, i) =>
    Math.max(stripAnsi(h).length, ...rows.map((r) => stripAnsi(r[i]).length))
  )
  const fmt = (cells) =>
    cells.map((cell, i) => cell + ' '.repeat(widths[i] - stripAnsi(cell).length)).join('  ')
  console.log(c.bold(fmt(headers)))
  console.log(c.dim(widths.map((w) => '─'.repeat(w)).join('  ')))
  for (const r of rows) console.log(fmt(r))
}

const bumpColor = { major: c.red, minor: c.yellow, patch: c.green, prerelease: c.dim }
const days = (n) => (n === null || n === undefined ? '?' : `${n}d`)

function report(results) {
  const statusLabel = {
    ready: c.green('✔ ready'),
    partial: c.yellow('◐ ready (latest still cooling)'),
    cooling: c.blue('⏳ cooling down'),
    'major-skipped': c.dim('major available (skipped)'),
    current: c.dim('up to date'),
    unpinned: c.magenta('⚠ not pinned'),
    error: c.red('✖ error'),
  }
  const interesting = results.filter((r) => r.status !== 'current')
  const upToDate = results.length - interesting.length

  console.log()
  console.log(
    c.bold(`Dependency check`) +
      c.dim(
        ` — ${results.length} packages, cooldown ${cooldown} days${args['skip-major'] ? ', skipping major' : ''}`
      )
  )
  console.log()

  if (interesting.length) {
    const order = ['ready', 'partial', 'cooling', 'major-skipped', 'unpinned', 'error']
    interesting.sort(
      (a, b) => order.indexOf(a.status) - order.indexOf(b.status) || a.name.localeCompare(b.name)
    )
    table(
      interesting.map((r) => [
        r.name,
        r.current,
        r.latest ? `${r.latest} ${c.dim(`(${days(r.latestAge)})`)}` : '-',
        r.target ? `${r.target} ${c.dim(`(${days(r.targetAge)})`)}` : '-',
        r.bump ? bumpColor[r.bump](r.bump) : '',
        statusLabel[r.status] +
          (r.status === 'cooling' ? c.dim(` ${days(r.daysLeft)} left`) : '') +
          (r.error ? c.red(` ${r.error}`) : '') +
          (r.warning ? c.yellow(` (${r.warning})`) : ''),
        c.dim(r.sections.join(', ')),
      ]),
      ['Package', 'Current', 'Latest (age)', 'Eligible (age)', 'Type', 'Status', 'Defined in']
    )
    console.log()
  }
  console.log(c.dim(`${upToDate} package(s) up to date.`))
}

/*
 * Main
 */
const raw = await readFile(args.file, 'utf8')
const eol = raw.includes('\r\n') ? '\r\n' : '\n'
const lines = raw.split(/\r?\n/)
const deps = findDependencies(lines)

if (deps.length === 0) {
  console.log('No matching dependencies found.')
  process.exit(0)
}

// The same package may be pinned (literally, not via alias) in more than one place.
// Group by name + version so we only query the registry once per package.
const groups = new Map()
for (const d of deps) {
  const key = `${d.name}@${d.version}`
  if (!groups.has(key)) groups.set(key, { name: d.name, current: d.version, entries: [] })
  groups.get(key).entries.push(d)
}

const now = Date.now()
const docs = new Map()
const names = [...new Set(deps.map((d) => d.name))]
if (process.stderr.isTTY)
  process.stderr.write(c.dim(`Querying ${registry} for ${names.length} packages…\r`))
await pool(names, CONCURRENCY, async (name) => {
  try {
    docs.set(name, await fetchPackument(name))
  } catch (err) {
    docs.set(name, err)
  }
})
if (process.stderr.isTTY) process.stderr.write(' '.repeat(80) + '\r')

const results = [...groups.values()].map(({ name, current, entries }) => {
  const doc = docs.get(name)
  const sections = [...new Set(entries.map((e) => e.section).filter(Boolean))]
  if (doc instanceof Error)
    return { name, current, status: 'error', error: doc.message, sections, entries }
  return { ...analyze(name, current, doc, now), sections, entries }
})

report(results)

const updates = results.filter((r) => r.target)
if (!args.update) {
  if (updates.length) {
    console.log(
      c.dim(`${updates.length} update(s) can be applied. Run `) +
        c.cyan('npm run updeps') +
        c.dim(' to update dependencies.')
    )
  }
  process.exit(results.some((r) => r.status === 'error') ? 1 : 0)
}

if (updates.length === 0) {
  console.log('Nothing to update.')
  process.exit(0)
}

for (const r of updates) {
  for (const e of r.entries) {
    lines[e.index] =
      `${e.indent}${e.kq}${e.name}${e.kq}:${e.sep}${e.anchor ?? ''}${e.vq}${r.target}${e.vq}${e.rest}`
  }
}
const output = lines.join(eol)

// Sanity check: make sure we still produce valid YAML (if js-yaml is available)
try {
  const yaml = await import('js-yaml')
  ;(yaml.load ?? yaml.default.load)(output)
} catch (err) {
  if (err?.code !== 'ERR_MODULE_NOT_FOUND') {
    console.error(c.red(`Refusing to write: result is not valid YAML\n${err.message}`))
    process.exit(1)
  }
}

await writeFile(args.file, output)
console.log()
console.log(
  c.green(`Updated ${updates.length} package(s) in ${path.relative(process.cwd(), args.file)}:`)
)
for (const r of updates) {
  console.log(`  ${r.name} ${c.dim(r.current)} → ${bumpColor[r.bump](r.target)}`)
}
