export const frontPanel = {
  name: 'sophie.frontPanel',
  measurements: [],
  optionalMeasurements: [],
  options: {},

  draft: ({
    Point,
    points,
    Path,
    paths,
    snippets,
    Snippet,
    macro,
    measurements,
    part,
    sa,
    store,
    paperless,
  }) => {
    /*
     * fetch constants
     */

    const totalLength = measurements.waistToUnderbust + store.get('skirtLength')
    const underbust = store.get('underbust')
    const waist = store.get('waist')
    const hips = store.get('hips')
    const seat = store.get('seat')
    const necklineCoverage = store.get('necklineCoverage')
    const bottomWidth = store.get('bottomWidth')

    /*
     * Create the points
     */
    points.topCenterpoint = new Point(0, -necklineCoverage)
    points.foldCenterpoint = new Point(0, totalLength / 2)
    points.bottomCenterpoint = new Point(0, totalLength)
    points.bottomSide = new Point(bottomWidth / 4, totalLength)
    points.bottomToSeatTweak = new Point(
      seat / 4,
      (totalLength + measurements.waistToUnderbust + measurements.waistToSeat) / 2
    )
    points.seatSide = new Point(seat / 4, measurements.waistToUnderbust + measurements.waistToSeat)
    points.seatToHipsTweak = new Point(
      seat / 4,
      measurements.waistToUnderbust + (measurements.waistToSeat + measurements.waistToHips) / 2
    )
    points.hipsSide = new Point(hips / 4, measurements.waistToUnderbust + measurements.waistToHips)
    points.hipsToWaistTweak = new Point(
      waist / 4,
      measurements.waistToUnderbust + measurements.waistToHips / 2
    )
    points.waistSide = new Point(waist / 4, measurements.waistToUnderbust)
    points.waistToUnderbustTweak = new Point(waist / 4, measurements.waistToUnderbust / 2)
    points.underbustSide = new Point(underbust / 4, 0)

    /*
     * Construct the path
     */
    paths.seam = new Path()
      .move(points.bottomCenterpoint)
      .line(points.bottomSide)
      .curve_(points.bottomToSeatTweak, points.seatSide)
      .curve_(points.seatToHipsTweak, points.hipsSide)
      .curve_(points.hipsToWaistTweak, points.waistSide)
      .curve_(points.waistToUnderbustTweak, points.underbustSide)
      .line(points.topCenterpoint)
      .close()
      .addClass('fabric')

    macro('cutonfold', {
      from: points.topCenterpoint,
      to: points.bottomCenterpoint,
      id: 'front',
    })

    /*
     * Add seam allowance if enabled
     */
    if (sa) {
      paths.sa = paths.seam.offset(sa).addClass('fabric sa')
    }

    /*
     * Add paperless if enabled
     */

    //vertical distances
    if (paperless) {
      macro('vd', {
        from: points.bottomCenterpoint,
        to: points.topCenterpoint,
        x: points.topCenterpoint.x - sa - 10,
        id: 'vd0',
      })

      macro('vd', {
        from: points.topCenterpoint,
        to: points.underbustSide,
        x: points.bottomSide.x + sa + 10,
        id: 'vd1',
      })

      macro('vd', {
        from: points.underbustSide,
        to: points.waistSide,
        x: points.bottomSide.x + sa + 10,
        id: 'vd2',
      })

      macro('vd', {
        from: points.waistSide,
        to: points.hipsSide,
        x: points.bottomSide.x + sa + 10,
        id: 'vd3',
      })

      macro('vd', {
        from: points.hipsSide,
        to: points.seatSide,
        x: points.bottomSide.x + sa + 10,
        id: 'vd4',
      })
      macro('vd', {
        from: points.seatSide,
        to: points.bottomSide,
        x: points.bottomSide.x + sa + 10,
        id: 'vd5',
      })

      //horizontal distances
      macro('hd', {
        from: points.bottomCenterpoint,
        to: points.bottomSide,
        y: points.bottomSide.y + sa + 10,
        id: 'hd0',
      })

      macro('hd', {
        from: points.seatSide,
        to: points.bottomSide,
        y: points.seatSide.y,
        id: 'hd1',
      })

      macro('hd', {
        from: points.hipsSide,
        to: points.bottomSide,
        y: points.hipsSide.y,
        id: 'hd2',
      })
      macro('hd', {
        from: points.waistSide,
        to: points.bottomSide,
        y: points.waistSide.y,
        id: 'hd3',
      })
      macro('hd', {
        from: points.underbustSide,
        to: points.bottomSide,
        y: points.underbustSide.y,
        id: 'hd4',
      })
      macro('hd', {
        from: points.topCenterpoint,
        to: points.bottomSide,
        y: points.topCenterpoint.y - 10,
        id: 'hd5',
      })

      //linear distances
      macro('ld', {
        from: points.topCenterpoint,
        to: points.underbustSide,
        id: 'ld1',
      })
    }

    /*
     * Add grainline to indicate bias cut
     */
    points.grainlineFrom = points.foldCenterpoint.shift(-45, totalLength * 0.1)
    points.grainlineTo = points.foldCenterpoint.shift(-45, totalLength * 0.4)
    macro('grainline', {
      from: points.grainlineFrom,
      to: points.grainlineTo,
    })

    /*
     * Add notches
     */
    snippets.waist = new Snippet('notch', points.waistSide)
    snippets.seat = new Snippet('notch', points.seatSide)

    /*
     * Add cut list
     */
    store.cutlist.addCut({ cut: 1, from: 'fabric', onFold: 1, onBias: 1 })

    /*
     * Add the title
     */
    points.title = new Point(hips / 8, totalLength / 4)
    macro('title', {
      at: points.title,
      nr: 3,
      title: 'Front Panel',
      align: 'center',
      scale: 0.8,
    })

    /*
     * Add the scalebox
     */
    points.scalebox = points.title.shift(-90, 65)
    macro('scalebox', { at: points.scalebox })

    return part
  },
}
