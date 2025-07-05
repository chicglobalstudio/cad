import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const back = {
  name: 'sarah.back',
  measurements: [],
  optionalMeasurements: [],
  options: {},
  plugins: [pathUtilsPlugin],
  from: base,
  draft: ({ Point, points, Path, paths, sa, macro, part, store }) => {
    paths.centerBack = new Path().move(points.cbTop).line(points.cbBottom).hide()

    paths.sideBack = new Path()
      .move(points.sideBottom)
      .line(points.sideSeat)
      .curve(points.sshBCp, points.sshBCp, points.sshCpC)
      .curve(points.sshTCp, points.sshTCp, points.sbTop)
      .hide()

    paths.backTop = new Path()
      .move(points.sbTop)
      .curve(points.sbtCp, points.bodRCp, points.backOutsideDartRight)
      .line(points.backOutsideDartBottom)
      .line(points.backOutsideDartLeft)
      .curve(points.bodLCp, points.bidRCp, points.backInsideDartRight)
      .line(points.backInsideDartBottom)
      .line(points.backInsideDartLeft)
      .curve(points.bidLCp, points.cbTopCp, points.cbTop)
      .hide()

    paths.backTopSa = new Path().move(points.sbTop).line(points.cbTop).hide()

    paths.fabric = paths.centerBack
      .clone()
      .join(paths.sideBack)
      .join(paths.backTop)
      .addClass('fabric')

    if (sa) {
      const hem = store.get('sarah.hem')
      paths.hem = macro('hem', {
        class: 'fabric',
        path1: 'centerBack',
        path2: 'sideBack',
        hemWidth: hem,
      }).hide()
      paths.sa = macro('sa', {
        paths: ['centerBack', { p: 'hem', offset: 0 }, 'sideBack', 'backTopSa'],
      })
    }

    /*
     * Add the text
     */
    points.text = points.cbSeat.shiftFractionTowards(points.sideSeat, 0.25).addText('Hello World')

    /*
     * Add the title
     */
    points.title = points.text.shift(0, 100)
    macro('title', {
      at: points.title,
      nr: 1,
      title: 'box',
      align: 'center',
      scale: 0.8,
    })

    return part
  },
}
