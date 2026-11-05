import about from '../about.json' with { type: 'json' }

/*
 * This is plugin-dart
 *
 *
 */

const mod = (n, d) => ((n % d) + d) % d

const adjustPath = (mode, Path, paths, points, path, name, curvature, curveDepth) => {
  let control = 'Cp1'
  let direction = -1
  if (mode === 'Left') {
    // reverse the direction so we can keep the adjustment code the same for both sides
    paths[name + mode] = paths[name + mode].reverse().hide()
    control = 'Cp2'
    direction = 1
  }

  const angleAdjustment =
    90 -
    (mod(paths[name + mode].angleAt(paths[name + mode].end()), 180) -
      mod(points[name + mode].angle(paths[name + 'Dart' + mode].shiftAlong(1)), 180))

  const lengthPath = paths[name + mode].length()

  let ops = paths[name + mode].ops[paths[name + mode].ops.length - 1]

  if (ops.type === 'line') {
    const from = paths[name + mode].ops[paths[name + mode].ops.length - 2].to.copy()
    const newOps = {
      type: 'curve',
      cp1: from,
      cp2: ops.to.shiftFractionTowards(from, 0.3),
      to: ops.to.copy(),
    }
    paths[name + mode].replaceop(ops, newOps)
    ops = newOps
  }
  const opsCp2Dist = ops.to.dist(ops.cp2) * ((100 - Math.abs(angleAdjustment) * 2) / 100)

  let iter = 0
  let pathDiff = 0
  let dartDiff = 0
  const lengthDart = points[name + 'Middle'].dist(points[name + 'Bottom'])
  const targetPathPoint = paths[name + mode].start()
  do {
    ops.cp1 = ops.cp1.shiftTowards(targetPathPoint, pathDiff)
    ops.cp2 = ops.to.shift(
      mod(paths[name + 'Dart' + mode].angleAt(points[name + mode]), 180) + direction * 90,
      opsCp2Dist
    )
    ops.to = ops.to.shiftTowards(targetPathPoint, pathDiff)
    ops.to = ops.to.shiftTowards(points[name + 'Bottom'], dartDiff)
    points[name + mode] = ops.to.copy()
    points[name + mode + control] = points[name + mode].shift(
      points[name + mode].angle(points[name + 'Bottom']) + curvature * direction,
      points[name + mode].dist(points[name + 'Bottom']) * curveDepth
    )

    paths[name + 'Dart' + mode] = new Path()
      .move(points[name + mode])
      .curve_(points[name + mode + control], points[name + 'Bottom'])
      .hide()
    pathDiff = paths[name + mode].length() - lengthPath
    dartDiff = paths[name + 'Dart' + mode].length() - lengthDart
    iter++
  } while (iter < 100 && (pathDiff < -1 || pathDiff > 1 || dartDiff < -1 || dartDiff > 1))
  ops.cp2 = ops.to.shift(
    mod(paths[name + 'Dart' + mode].angleAt(points[name + mode]), 180) + direction * 90,
    opsCp2Dist
  )

  points[name + mode].x = ops.to.x
  points[name + mode].y = ops.to.y

  paths[name + mode].ops[0].to.name = path.ops[0].to.name
  paths[name + mode].ops[1].to.name = name + mode
  paths[name + mode].ops[1].cp2.name = name + mode + (mode === 'Right' ? 'Cp2' : 'Cp1')
  points[name + mode + (mode === 'Right' ? 'Cp2' : 'Cp1')] = paths[name + mode].ops[1].cp2.clone()

  if (mode === 'Left') {
    paths[name + mode] = paths[name + mode].reverse().hide()
    paths[name + 'Dart' + mode] = paths[name + 'Dart' + mode].reverse().hide()
  }
}

export const plugin = {
  name: about.id,
  version: about.version,
  macros: {
    dart: function (mc, { points, paths, Path, store, utils, log }) {
      const {
        path = null,
        depth = 0,
        width = 0,
        middle = 0.5,
        curvature = 0,
        curveDepth = 0.35,
        angle = 90,
        name = 'dart',
      } = mc

      console.log('dart!')
      console.log(JSON.parse(JSON.stringify(mc)))

      if (null === path) return null
      if (path instanceof Path !== true)
        log.warn("Called `Macro('dart',{path: p}) but `p` is not a `Path` object")
      if (depth <= 0 || width <= 0) return null

      const pathLength = path.length()
      points[name + 'Middle'] = path.shiftFractionAlong(middle)
      if (null === points[name + 'Middle']) return null
      points[name + 'Right'] = path.shiftAlong(pathLength * middle - width / 2)
      points[name + 'Left'] = path.shiftAlong(pathLength * middle + width / 2)

      const pathAngle = path.angleAt(points[name + 'Middle'])

      points[name + 'Bottom'] = points[name + 'Middle'].shift(pathAngle + angle, depth)

      points[name + 'RightCp1'] = points[name + 'Right'].shift(
        points[name + 'Right'].angle(points[name + 'Bottom']) + curvature,
        points[name + 'Right'].dist(points[name + 'Bottom']) * curveDepth
      )
      points[name + 'LeftCp2'] = points[name + 'Left'].shift(
        points[name + 'Left'].angle(points[name + 'Bottom']) - curvature,
        points[name + 'Left'].dist(points[name + 'Bottom']) * curveDepth
      )

      paths[name + 'Right'] = path.split(points[name + 'Right'])[0]
      paths[name + 'Left'] = path.split(points[name + 'Left'])[1]
      paths[name + 'Right'].hide()
      paths[name + 'Left'].hide()

      paths[name + 'DartRight'] = new Path()
        .move(points[name + 'Right'])
        .curve_(points[name + 'RightCp1'], points[name + 'Bottom'])
        .hide()

      paths[name + 'DartLeft'] = new Path()
        .move(points[name + 'Bottom'])
        ._curve(points[name + 'LeftCp2'], points[name + 'Left'])
        .hide()

      adjustPath('Right', Path, paths, points, path, name, curvature, curveDepth)
      adjustPath('Left', Path, paths, points, path, name, curvature, curveDepth)

      const intersect = utils.beamsIntersect(
        points[name + 'Left'],
        points[name + 'LeftCp1'],
        points[name + 'Right'],
        points[name + 'RightCp2']
      )

      if (intersect) {
        points[name + 'Middle'] = intersect.copy()
      }

      paths[name] = new Path()
        .move(path.start())
        .join(paths[name + 'Right'])
        .join(paths[name + 'DartRight'])
        .join(paths[name + 'DartLeft'])
        .join(paths[name + 'Left'])
        .hide()

      paths[name + 'DartSA'] = new Path()
        .move(points[name + 'Right'])
        .line(points[name + 'Middle'])
        .line(points[name + 'Left'])
        .hide()

      paths[name + 'SA'] = new Path()
        .move(path.start())
        .join(paths[name + 'Right'])
        .join(paths[name + 'DartSA'])
        .join(paths[name + 'Left'])
        .hide()

      return store.getMacroIds(mc.id)
    },
  },
}

/*
 * More specifically named exports
 */
export const dartPlugin = plugin
export const pluginDart = plugin
