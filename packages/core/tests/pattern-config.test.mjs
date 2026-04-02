import { expect } from 'chai'
import { Design } from '../src/design.mjs'

describe('PatternConfig', () => {
  const partGeneric = {
    name: 'generic',
    options: {
      testOption: { pct: 0 },
      priorityOption: { pct: 0 },
    },
    draft: ({ part }) => part,
  }

  const partSpecific = {
    name: 'specific',
    from: partGeneric,
    options: {
      testOption: { pct: 10 },
    },
    draft: ({ part }) => part,
  }

  const partExtraSpecific = {
    name: 'extraSpecific',
    after: partSpecific,
    options: {
      priorityOption: { pct: 20 },
    },
    draft: ({ part }) => part,
  }

  const partBefore = {
    name: 'beforePart',
    draft: ({ part }) => part,
  }

  const partAfterBefore = {
    name: 'afterBeforePart',
    before: partBefore,
    options: {
      beforeOption: { pct: 30 },
    },
    draft: ({ part }) => part,
  }

  const TestDesign = new Design({
    parts: [partExtraSpecific, partAfterBefore],
  })

  it('specific should override generic (from)', () => {
    const pattern = new TestDesign()
    const config = pattern.getConfig()
    expect(config.options.testOption.pct).to.equal(10)
  })

  it('extraSpecific should override generic (after)', () => {
    const pattern = new TestDesign()
    const config = pattern.getConfig()
    expect(config.options.priorityOption.pct).to.equal(20)
  })

  it('before: [part] should correctly affect draft order', () => {
    const pattern = new TestDesign()
    const config = pattern.getConfig()
    const order = config.draftOrder
    expect(order.indexOf('afterBeforePart')).to.be.below(order.indexOf('beforePart'))
  })

  it('transitive dependencies should be correctly resolved', () => {
    const pattern = new TestDesign()
    const config = pattern.getConfig()
    expect(config.resolvedDependencies.specific).to.include('generic')
    expect(config.resolvedDependencies.extraSpecific).to.include('specific')
    expect(config.resolvedDependencies.extraSpecific).to.include('generic')
  })

  it('before: [part] should correctly affect resolvedDependencies', () => {
    const pattern = new TestDesign()
    const config = pattern.getConfig()
    expect(config.resolvedDependencies.beforePart).to.include('afterBeforePart')
  })

  it('should throw an error on circular dependencies (from)', () => {
    const partA = { name: 'partA', draft: ({ part }) => part }
    const partB = { name: 'partB', from: partA, draft: ({ part }) => part }
    partA.from = partB
    expect(() => new Design({ parts: [partA] })).to.throw('Circular dependency detected')
  })

  it('should throw an error on circular dependencies (after)', () => {
    const partA = { name: 'partA', draft: ({ part }) => part }
    const partB = { name: 'partB', after: partA, draft: ({ part }) => part }
    partA.after = partB
    expect(() => new Design({ parts: [partA] })).to.throw('Circular dependency detected')
  })

  it('should throw an error on circular dependencies (before)', () => {
    const partA = { name: 'partA', draft: ({ part }) => part }
    const partB = { name: 'partB', before: partA, draft: ({ part }) => part }
    partA.before = partB
    expect(() => new Design({ parts: [partA] })).to.throw('Circular dependency detected')
  })

  it('should throw an error on circular dependencies (before, after)', () => {
    const partA = { name: 'partA', draft: ({ part }) => part }
    const partB = { name: 'partB', before: partA, after: partA, draft: ({ part }) => part }
    expect(() => new Design({ parts: [partB] })).to.throw('Circular dependency detected')
  })

  it('should throw an error on circular dependencies (long chain: A -> B -> C -> A)', () => {
    const partA = { name: 'partA', draft: ({ part }) => part }
    const partB = { name: 'partB', after: partA, draft: ({ part }) => part }
    const partC = { name: 'partC', after: partB, draft: ({ part }) => part }
    partA.after = partC
    expect(() => new Design({ parts: [partA] })).to.throw('Circular dependency detected')
  })

  it('should throw an error on circular dependencies (before long chain: A -> B -> C -> A)', () => {
    const partA = { name: 'partA', draft: ({ part }) => part }
    const partB = { name: 'partB', before: partA, draft: ({ part }) => part }
    const partC = { name: 'partC', before: partB, draft: ({ part }) => part }
    partA.before = partC
    expect(() => new Design({ parts: [partA] })).to.throw('Circular dependency detected')
  })

  it('should throw an error on circular dependencies (self-reference before)', () => {
    const partA = { name: 'partA', draft: ({ part }) => part }
    partA.before = partA
    expect(() => new Design({ parts: [partA] })).to.throw('Circular dependency detected')
  })

  it('should not throw an error on redundant but non-circular dependencies (A depends on B, C depends on both A and B)', () => {
    const partR1 = { name: 'r1', draft: ({ part }) => part }
    const partR2 = { name: 'r2', after: partR1, draft: ({ part }) => part }
    const partR3 = { name: 'r3', after: [partR1, partR2], draft: ({ part }) => part }
    expect(() => new Design({ parts: [partR3] })).to.not.throw()
  })

  it('should resolve distances correctly', () => {
    const pattern = new TestDesign()
    const config = pattern.getConfig()
    expect(config.__mutated.partDistance.extraSpecific).to.equal(1)
    expect(config.__mutated.partDistance.specific).to.be.at.least(2)
    expect(config.__mutated.partDistance.generic).to.be.at.least(3)
  })

  it('should log a warning if an option is defined multiple times with the same priority', () => {
    const part1 = {
      name: 'part1',
      options: { sameOpt: { pct: 10 } },
      draft: ({ part }) => part,
    }
    const part2 = {
      name: 'part2',
      options: { sameOpt: { pct: 20 } },
      draft: ({ part }) => part,
    }
    const WarningDesign = new Design({ parts: [part1, part2] })
    const pattern = new WarningDesign()

    let warningLogged = false
    pattern.store.log.warn = (msg) => {
      if (msg.includes('sameOpt') && msg.includes('same priority')) {
        warningLogged = true
      }
    }

    pattern.getConfig()
    expect(warningLogged).to.equal(true)
  })
})
