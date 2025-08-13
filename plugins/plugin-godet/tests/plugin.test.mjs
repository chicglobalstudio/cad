import { expect } from 'chai'
import { round, Design } from '@freesewing/core'
import { plugin } from '../src/index.mjs'

const [from, left, right, bottom, hem, lrm, seam, allowance] = [
  '__macro_godet_godet_from',
  '__macro_godet_godet_left',
  '__macro_godet_godet_right',
  '__macro_godet_godet_bottom',
  '__macro_godet_godet_hem',
  '__macro_godet_godet_lrm',
  '__macro_godet_godet_seam',
  '__macro_godet_godet_allowance',
]

const radians = function (degrees) {
  return (degrees * Math.PI) / 180
}

describe('Arc godet', () => {
  it('should be default', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    let c = pattern.parts[0].test.points
    const x = 25 * Math.sin(radians(15))
    const y = 25 * Math.cos(radians(15))
    expect(c[from].x).to.equal(0)
    expect(c[from].y).to.equal(0)
    expect(round(c[left].x)).to.equal(round(-x))
    expect(round(c[left].y)).to.equal(round(y))
    expect(round(c[right].x)).to.equal(round(x))
    expect(round(c[right].y)).to.equal(round(y))
    expect(round(c[bottom].x)).to.equal(0)
    expect(round(c[bottom].y)).to.equal(25)
    expect(round(c[lrm].dist(c[left]))).to.equal(round(c[lrm].dist(c[right])))
    expect(round(c[bottom].dist(c[left]))).to.equal(round(c[bottom].dist(c[right])))
  })

  it('should be generated when specified', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
          shape: 'arc',
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    let c = pattern.parts[0].test.points
    const x = round(25 * Math.sin(radians(15)))
    const y = round(25 * Math.cos(radians(15)))
    expect(c[from].x).to.equal(0)
    expect(c[from].y).to.equal(0)
    expect(round(c[left].x)).to.equal(-x)
    expect(round(c[left].y)).to.equal(y)
    expect(round(c[right].x)).to.equal(x)
    expect(round(c[right].y)).to.equal(y)
    expect(round(c[bottom].x)).to.equal(0)
    expect(round(c[bottom].y)).to.equal(25)
    expect(round(c[lrm].dist(c[left]))).to.equal(round(c[lrm].dist(c[right])))
    expect(round(c[bottom].dist(c[left]))).to.equal(round(c[bottom].dist(c[right])))
  })

  it('should generate a seam path', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
          shape: 'arc',
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    const x = round(25 * Math.sin(radians(15)))
    const y = round(25 * Math.cos(radians(15)))
    let c = pattern.parts[0].test.paths[seam].ops
    expect(round(c[0].to.x)).to.equal(0)
    expect(round(c[0].to.y)).to.equal(0)
    expect(round(c[1].to.x)).to.equal(-x)
    expect(round(c[1].to.y)).to.equal(y)
    expect(round(c[2].to.x)).to.equal(x)
    expect(round(c[2].to.y)).to.equal(y)
    expect(round(c[3].to.x)).to.equal(0)
    expect(round(c[3].to.y)).to.equal(0)
  })
})

describe('Triangle godet', () => {
  it('should be generated when specified', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
          shape: 'triangle',
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    let c = pattern.parts[0].test.points
    const x = 25 * Math.sin(radians(15))
    const y = 25 * Math.cos(radians(15))
    expect(c[from].x).to.equal(0)
    expect(c[from].y).to.equal(0)
    expect(round(c[left].x)).to.equal(round(-x))
    expect(round(c[left].y)).to.equal(round(y))
    expect(round(c[right].x)).to.equal(round(x))
    expect(round(c[right].y)).to.equal(round(y))
    expect(round(c[lrm].dist(c[left]))).to.equal(round(c[lrm].dist(c[right])))
    expect(round(c[bottom].dist(c[left]))).to.equal(round(c[bottom].dist(c[right])))

    expect(round(c[lrm].y)).to.equal(round(c[left].y))
    expect(round(c[lrm].y)).to.equal(round(c[right].y))
    expect(round(c[lrm].x)).to.equal(round(c[bottom].x))
    expect(round(c[lrm].y)).to.equal(round(c[bottom].y))
  })

  it('should generate a seam path', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
          shape: 'triangle',
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    const x = round(25 * Math.sin(radians(15)))
    const y = round(25 * Math.cos(radians(15)))
    let c = pattern.parts[0].test.paths[seam].ops
    expect(round(c[0].to.x)).to.equal(0)
    expect(round(c[0].to.y)).to.equal(0)
    expect(round(c[1].to.x)).to.equal(-x)
    expect(round(c[1].to.y)).to.equal(y)
    expect(round(c[2].to.x)).to.equal(x)
    expect(round(c[2].to.y)).to.equal(y)
    expect(round(c[3].to.x)).to.equal(0)
    expect(round(c[3].to.y)).to.equal(0)
  })
})

describe('Squared godet', () => {
  it('should be generated when specified', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
          shape: 'squared',
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    let c = pattern.parts[0].test.points
    const x = 25 * Math.sin(radians(15))
    const y = 25 * Math.cos(radians(15))
    expect(c[from].x).to.equal(0)
    expect(c[from].y).to.equal(0)
    expect(round(c[left].x)).to.equal(round(-x))
    expect(round(c[left].y)).to.equal(round(y))
    expect(round(c[right].x)).to.equal(round(x))
    expect(round(c[right].y)).to.equal(round(y))
    expect(round(c[lrm].dist(c[left]))).to.equal(round(c[lrm].dist(c[right])))
    expect(round(c[bottom].dist(c[left]))).to.equal(round(c[bottom].dist(c[right])))

    expect(round(c[lrm].y)).to.equal(round(c[left].y))
    expect(round(c[lrm].y)).to.equal(round(c[right].y))
    expect(round(c[lrm].x)).to.equal(round(c[bottom].x))
    expect(round(c[bottom].y - c[lrm].y))
      .to.equal(round(c[lrm].x - c[left].x))
      .to.equal(round(c[right].x - c[lrm].x))
    round
  })

  it('should generate a seam path', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
          shape: 'squared',
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    const x = round(25 * Math.sin(radians(15)))
    const y = round(25 * Math.cos(radians(15)))
    let c = pattern.parts[0].test.paths[seam].ops
    expect(round(c[0].to.x)).to.equal(0)
    expect(round(c[0].to.y)).to.equal(0)
    expect(round(c[1].to.x)).to.equal(-x)
    expect(round(c[1].to.y)).to.equal(y)
    expect(round(c[2].to.x)).to.equal(0)
    expect(round(c[2].to.y)).to.equal(round(y + x))
    expect(round(c[3].to.x)).to.equal(x)
    expect(round(c[3].to.y)).to.equal(y)
    expect(round(c[4].to.x)).to.equal(0)
    expect(round(c[4].to.y)).to.equal(0)
  })
})

describe('Kite godet', () => {
  it('should be generated when specified', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
          shape: 'kite',
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    let c = pattern.parts[0].test.points
    const x = 25 * Math.sin(radians(15))
    const y = 25 * Math.cos(radians(15))
    expect(c[from].x).to.equal(0)
    expect(c[from].y).to.equal(0)
    expect(round(c[left].x)).to.equal(round(-x))
    expect(round(c[left].y)).to.equal(round(y))
    expect(round(c[right].x)).to.equal(round(x))
    expect(round(c[right].y)).to.equal(round(y))
    expect(round(c[lrm].dist(c[left]))).to.equal(round(c[lrm].dist(c[right])))
    expect(round(c[bottom].dist(c[left]))).to.equal(round(c[bottom].dist(c[right])))

    expect(round(c[lrm].y)).to.equal(round(c[left].y))
    expect(round(c[lrm].y)).to.equal(round(c[right].y))
    expect(round(c[lrm].x)).to.equal(round(c[bottom].x))
    expect(round(c[lrm].y)).to.equal(round(c[bottom].y))
  })

  it('should have a configurable length', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
          shape: 'kite',
          extraLength: 25,
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    let c = pattern.parts[0].test.points
    const x = 25 * Math.sin(radians(15))
    const y = 25 * Math.cos(radians(15))
    expect(c[from].x).to.equal(0)
    expect(c[from].y).to.equal(0)
    expect(round(c[left].x)).to.equal(round(-x))
    expect(round(c[left].y)).to.equal(round(y))
    expect(round(c[right].x)).to.equal(round(x))
    expect(round(c[right].y)).to.equal(round(y))
    expect(round(c[lrm].dist(c[left]))).to.equal(round(c[lrm].dist(c[right])))
    expect(round(c[bottom].dist(c[left]))).to.equal(round(c[bottom].dist(c[right])))

    expect(round(c[lrm].y)).to.equal(round(c[left].y))
    expect(round(c[lrm].y)).to.equal(round(c[right].y))
    expect(round(c[bottom].x)).to.equal(round(0))
    expect(round(c[bottom].y)).to.equal(round(c[lrm].y + 25))
  })

  it('should generate a seam path', () => {
    const part = {
      name: 'test',
      draft: ({ Point, points, macro, part }) => {
        points.anchorPoint = new Point(0, 0)
        macro('godet', {
          from: points.anchorPoint,
          radius: 25,
          shape: 'kite',
          extraLength: 25,
        })

        return part
      },
      plugins: [plugin],
    }
    const Test = new Design({ parts: [part] })
    const pattern = new Test()
    pattern.draft()
    const x = round(25 * Math.sin(radians(15)))
    const y = round(25 * Math.cos(radians(15)))
    let c = pattern.parts[0].test.paths[seam].ops
    expect(round(c[0].to.x)).to.equal(0)
    expect(round(c[0].to.y)).to.equal(0)
    expect(round(c[1].to.x)).to.equal(-x)
    expect(round(c[1].to.y)).to.equal(y)
    expect(round(c[2].to.x)).to.equal(0)
    expect(round(c[2].to.y)).to.equal(y + 25)
    expect(round(c[3].to.x)).to.equal(x)
    expect(round(c[3].to.y)).to.equal(y)

    expect(round(c[4].to.x)).to.equal(0)
    expect(round(c[4].to.y)).to.equal(0)
  })
})
