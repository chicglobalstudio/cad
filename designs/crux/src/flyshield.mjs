import { basepoints } from './basepoints.mjs'

export const flyShield = {
  name: 'crux.flyshield',
  from: basepoints,
  draft: ({ points, Path, paths, sa, store, macro, part }) => {
    for (const i in paths) {
      if ('fly' !== i) delete paths[i]
    }
    for (const i in points) {
      if (['pZ', 'flyTop', 'flyBottom', 'flyTopRight', 'pFBcpZ', 'pZcpFB'].indexOf(i) === -1)
        delete points[i]
    }
    points.flyTopRight = paths.fly.start()

    const angle = points.flyTopRight.angle(points.pZ)
    macro('transform', {
      transform: 'rotate',
      angle: 270 - angle,
      c: points.flyTopRight,
      clone: false,
      points: ['pZ', 'flyTop', 'flyBottom', 'pFBcpZ', 'pZcpFB'],
      paths: ['fly'],
    })

    paths.seam = paths.fly.clone().line(paths.fly.start()).close().attr('class', 'fabric').unhide()

    points.gridAnchor = points.pZ.clone()

    store.cutlist.addCut({ cut: 1, onFold: true, from: 'fabric' })

    points.title = points.pZ.shiftFractionTowards(
      points.flyTop.shiftFractionTowards(points.flyTopRight, 0.6),
      0.5
    )
    macro('title', {
      nr: 11,
      at: points.title,
      title: 'flyshield',
      align: 'center',
      scale: 0.35,
      rotation: 90,
      classes: { nr: 'text-xl note font-bold' },
    })
    macro('cutonfold', { from: points.flyTop, to: points.flyBottom, offset: 7 })

    if (sa) {
      paths.sa = paths.seam.offset(sa)
      const intersects = paths.sa.intersectsBeam(points.flyTop, points.flyBottom)
      points.saStart = paths.sa.start().addCircle(3)
      paths.sa = new Path()
        .move(points.flyBottom)
        .join(paths.sa.split(intersects[1])[1].join(paths.sa.split(intersects[0])[0]))
        .line(points.flyTop)
        .attr('class', 'fabric sa')
    }

    return part
  },
}
