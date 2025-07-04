import { base } from './base.mjs'

export const back = {
  name: 'sarah.back',
  measurements: [],
  optionalMeasurements: [],
  options: {},
  from: base,
  draft: ({ Point, points, Path, paths, sa, macro, part }) => {
    paths.back = new Path()
      .move(points.cbTop)
      .line(points.cbBottom)
      .line(points.sideBottom)
      .line(points.sideSeat)
      .curve(points.sshBCp, points.sshBCp, points.sshCpC)
      .curve(points.sshTCp, points.sshTCp, points.sbTop)
      .curve(points.sbtCp, points.bodRCp, points.backOutsideDartRight)
      .line(points.backOutsideDartBottom)
      .line(points.backOutsideDartLeft)
      .curve(points.bodLCp, points.bidRCp, points.backInsideDartRight)
      .line(points.backInsideDartBottom)
      .line(points.backInsideDartLeft)
      .curve(points.bidLCp, points.cbTopCp, points.cbTop)
      .close()
      .addClass('fabric')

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
