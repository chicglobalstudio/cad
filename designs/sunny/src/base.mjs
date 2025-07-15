import { pctBasedOn } from '@freesewing/core'

export const base = {
  name: 'sunny.base',
  measurements: ['waist', 'waistToSeat', 'waistToHips'],
  optionalMeasurements: [],
  options: {
    centerBoxPleat: true,
    waistEase: {
      pct: 20,
      min: -30,
      max: 30,
      ...pctBasedOn('waistToHips'),
      menu: 'fit',
    },
    pleatOverlap: {
      pct: 0,
      min: 0,
      max: 99,
      menu: 'style',
    },
    sideOpeningLength: {
      pct: 75,
      min: 0,
      max: 100,
      ...pctBasedOn('waistToHips'),
      menu: 'fit',
    },
    length: {
      pct: 100,
      min: 25,
      max: 400,
      ...pctBasedOn('waist'),
      menu: 'style',
    },
    waistbandWidth: {
      pct: 25,
      min: 0,
      max: 100,
      ...pctBasedOn('waistToHips'),
      menu: (mergedOptions) => (mergedOptions.fabricWaistband ? 'style' : false),
    },
    fabricWaistband: {
      bool: false,
      menu: 'style',
    },
    waistbandLength: {
      pct: 250,
      min: 100,
      max: 500,
      ...pctBasedOn('waist'),
      menu: 'style',
    },
  },
  draft: ({
    Point,
    points,
    Path,
    paths,
    macro,
    part,
    measurements,
    options,
    store,
    expand,
    units,
  }) => {
    const waist = measurements.waist
    const hWaist = waist / 2
    const waistEase = measurements.waistToSeat * options.waistEase
    const l = options.length * measurements.waist
    store.set('length', l)
    const w = (hWaist * 3) / (1 - options.pleatOverlap) + waistEase
    store.set('width', w)

    const b = options.waistbandLength * measurements.waist
    store.set('waistbandLength', b)

    if (expand) {
      store.flag.preset('expandIsOn')
    }

    if (options.fabricWaistband) {
      const waistbandWidth = options.waistbandWidth * 4 * measurements.waistToHips
      store.set('waistbandWidth', waistbandWidth)
      store.flag.note({
        msg: 'sunny:fabricWaistbandSelected',
      })
      points.wbl = new Point(0, waistbandWidth)
      points.wtr = new Point(b, 0)
      points.wbr = new Point(b, waistbandWidth)
    } else {
      store.flag.note({
        msg: 'sunny:ribbonLength',
        replace: {
          waistbandLength: units(l),
        },
      })
    }

    /*
     * Create the points
     */
    points.tl = new Point(0, 0)
    points.bl = new Point(0, l)
    points.br = new Point(w, l)
    points.tr = new Point(w, 0)
    points.text = new Point(25, 50)

    points.title = points.text.shift(0, 100)

    return part
  },
}
