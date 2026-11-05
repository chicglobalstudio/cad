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

      console.log(JSON.parse(JSON.stringify(paths.pA.ops)))

      console.log('macro dart 1')
      macro('dart', {
        name: 'dart1',
        path: paths.pA,
        depth: 60,
        width: 10,
      })
      console.log('macro dart 2')
      macro('dart', {
        name: 'dart2',
        path: paths.pB,
        depth: 60,
        width: 10,
      })
      console.log('macro dart end')

      return part
    },
    plugins: [plugin],
  }
  const Pattern = new Design({ parts: [part] })
  const pattern = new Pattern()
  pattern.draft()

  console.log(JSON.parse(JSON.stringify(pattern.parts[0].test.paths)))
  console.log(JSON.parse(JSON.stringify(pattern.parts[0].test.paths.dart1DartRight.ops[1].to)))
})
