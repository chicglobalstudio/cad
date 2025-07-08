import { base as sarahBase } from '@freesewing/sarah'

function draftBase({
  points,
  Path,
  paths,
  options,
  sa,
  macro,
  part,
  store,
  snippets,
  Snippet,
  complete,
}) {
  return part
}

export const godet = {
  name: 'gale.godet',
  from: sarahBase,
  hide: { from: true },
  measurements: [],
  options: {
    godetRadius: {
      pct: 50,
      min: 0,
      max: 100,
      toAbs: (val, { measurements }, mergeOptions) => {
        return val * (mergeOptions.length * measurements.waistToFloor - measurements.waistToSeat)
      },
      fromAbs: (val, { measurements }, mergeOptions) => {
        return (
          Math.round(10000 * val) /
          (mergeOptions.length * measurements.waistToFloor - measurements.waistToSeat) /
          10000
        )
      },
      menu: 'style',
    },
    godetSweep: {
      deg: 45,
      min: 0,
      max: 360,
      menu: 'style',
    },
    cutBackOnFold: {
      bool: false,
      menu: 'style',
    },
  },
  draft: ({
    points,
    Path,
    paths,
    options,
    sa,
    macro,
    part,
    store,
    snippets,
    Snippet,
    complete,
    measurements,
  }) => {
    const length = options.length * measurements.waistToFloor
    const godetRadius = options.godetRadius * (length - measurements.waistToSeat)
    const godetSweep = options.godetSweep
    const hem = store.get('sarah.hem')
    points.godetCenter = points.cbBottom.shift(90, godetRadius)
    points.godetLeft = points.godetCenter.shift(-90 - godetSweep / 2, godetRadius)

    paths.godetSegment = new Path()
      .move(points.godetLeft)
      .circleSegment(godetSweep, points.godetCenter)

    points.godetRight = paths.godetSegment.end()
    paths.godetAngle = new Path()
      .move(points.godetRight)
      .line(points.godetCenter)
      .line(points.godetLeft)

    if (sa) {
      paths.sa = macro('sa', { paths: ['godetAngle', { p: paths.godetSegment, offset: hem }] })
    }

    points.gtitle = points.godetCenter.shift(-90, (godetRadius * 2) / 3)

    points.glogo = points.gtitle.shift(90, 100)
    snippets.logo = new Snippet('logo', points.glogo)

    /*
     * Add the title
     */
    macro('title', {
      at: points.gtitle,
      nr: 3,
      title: 'Godet',
      align: 'center',
      scale: 0.8,
    })

    return part
  },
}
