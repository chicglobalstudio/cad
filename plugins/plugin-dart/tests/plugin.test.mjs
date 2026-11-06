// Should probably have a lot more tests

import { expect } from 'chai'
import { Design } from '@freesewing/core'
import { plugin } from '../src/index.mjs'

describe('Dart Plugin Tests', () => {
  const part = {
    name: 'test',
    draft: ({ points, Point, macro, paths, Path, part, snippets, Snippet }) => {
      points.pStart = new Point(0, -100)
      points.pStartCpE = new Point(10, -80)
      points.pEnd = new Point(0, 100)
      points.pEndCpS = new Point(10, 80)

      paths.pA = new Path().move(points.pStart).curve(points.pStartCpE, points.pEndCpS, points.pEnd)
      paths.pB = new Path().move(points.pStart).line(points.pEnd)

      macro('dart', {
        name: 'dart1',
        path: paths.pA,
        depth: 60,
        width: 10,
      })
      macro('dart', {
        name: 'dart2',
        path: paths.pB,
        depth: 60,
        width: 10,
      })
      macro('dart', {
        name: 'dart3',
        path: paths.pA,
        depth: 0,
        width: 0,
      })

      return part
    },
    plugins: [plugin],
  }
  const Pattern = new Design({ parts: [part] })
  const pattern = new Pattern()
  pattern.draft()

  it('Should add paths', () => {
    expect(pattern.parts[0].test.paths.dart1).to.be.a('object')
    expect(pattern.parts[0].test.paths.dart1Right).to.be.a('object')
    expect(pattern.parts[0].test.paths.dart1Left).to.be.a('object')
    expect(pattern.parts[0].test.paths.dart1DartRight).to.be.a('object')
    expect(pattern.parts[0].test.paths.dart1DartLeft).to.be.a('object')
    expect(pattern.parts[0].test.paths.dart1DartSA).to.be.a('object')
    expect(pattern.parts[0].test.paths.dart1SA).to.be.a('object')
  })
  it('Should turn a line path into two curves', () => {
    expect(pattern.parts[0].test.paths.dart2Left.ops[1].type).to.equal('curve')
    expect(pattern.parts[0].test.paths.dart2Right.ops[1].type).to.equal('curve')
  })
  it('Should not add paths for a zero length dart', () => {
    expect(pattern.parts[0].test.paths.dart3).to.be.a('undefined')
  })
})
