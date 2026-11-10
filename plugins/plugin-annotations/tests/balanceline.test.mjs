import { expect } from 'chai'
import { Design, Path } from '@freesewing/core'
import { annotationsPlugin } from '../src/index.mjs'

describe('Balanceline Plugin Tests', () => {
  describe('Create from-to balanceline', function () {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.from = new Point(10, 20)
        points.to = new Point(200, 20)
        macro('balanceline', {
          from: points.from,
          to: points.to,
          force: true,
        })

        return part
      },
      plugins: [annotationsPlugin],
    }
    // Note that we're not loading core plugins but the local plugin
    const Test = new Design({ parts: [part], noCorePlugins: true })
    const pattern = new Test()
    pattern.draft()

    it('should draw a visible and hidden line and add text', () => {
      const c = pattern.parts[0].test.paths.__macro_balanceline_balanceline_line
      expect(c.attributes.get('class')).to.equal('contrast help')
      expect(c.attributes.get('data-text')).include('Balance line ')
      expect(c.attributes.get('data-text-class')).to.equal('fill-contrast center')
      expect(c.ops[0].type).to.equal('move')
      expect(c.ops[1].type).to.equal('line')
      expect(c.ops[0].to.x).to.equal(10)
      expect(c.ops[0].to.y).to.equal(20)
      expect(c.ops[1].to.x).to.equal(200)
      expect(c.ops[1].to.y).to.equal(20)
      const cd = pattern.parts[0].test.paths.__macro_balanceline_balanceline_linedimension
      expect(cd.attributes.get('class')).to.equal('hidden')
      expect(cd.attributes.get('data-text')).include('(19cm)')
      expect(cd.attributes.get('data-text-class')).to.equal('fill-contrast center')
    })
  })

  describe('Create path balanceline with text', function () {
    const part = {
      name: 'test',
      draft: ({ Point, points, Path, paths, macro, part }) => {
        points.from = new Point(10, 20)
        points.to = new Point(200, 20)
        paths.p = new Path().move(points.from).line(points.to)
        macro('balanceline', {
          path: paths.p,
          force: true,
        })

        return part
      },
      plugins: [annotationsPlugin],
    }
    // Note that we're not loading core plugins but the local plugin
    const Test = new Design({ parts: [part], noCorePlugins: true })
    const pattern = new Test()
    pattern.draft()

    it('should draw a line and add text', () => {
      const c = pattern.parts[0].test.paths.__macro_balanceline_balanceline_line
      expect(c.attributes.get('class')).to.equal('contrast help')
      expect(c.attributes.get('data-text')).include('Balance line ')
      expect(c.attributes.get('data-text-class')).to.equal('fill-contrast center')
      expect(c.ops[0].type).to.equal('move')
      expect(c.ops[1].type).to.equal('line')
      expect(c.ops[0].to.x).to.equal(10)
      expect(c.ops[0].to.y).to.equal(20)
      expect(c.ops[1].to.x).to.equal(200)
      expect(c.ops[1].to.y).to.equal(20)
    })
  })

  describe('Create path balanceline with measurements', function () {
    const part = {
      name: 'test',
      draft: ({ Point, points, Path, paths, macro, part }) => {
        points.from = new Point(10, 20)
        points.to = new Point(200, 20)
        paths.p = new Path().move(points.from).line(points.to)
        macro('balanceline', {
          path: paths.p,
          measurement: 18,
          force: true,
        })

        return part
      },
      plugins: [annotationsPlugin],
    }
    // Note that we're not loading core plugins but the local plugin
    const Test = new Design({ parts: [part], noCorePlugins: true })
    const pattern = new Test()
    pattern.draft()

    it('should draw a line and add text and snippets', () => {
      const s = pattern.parts[0].test.snippets
      console.log({ ss: s })
      expect(s).to.be.an('object')
      expect(Object.keys(s)).to.have.lengthOf(2)
    })
  })
})
