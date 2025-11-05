import { basepoints } from './basepoints.mjs'

export const flyShield = {
  name: 'crux.flyshield',
  from: basepoints,
  draft: ({ points, paths, sa, store, macro, part }) => {
    points.flyTopRight = paths.fly.start()

    const angle = points.flyTopRight.angle(points.pZ)
    console.log({ angle: angle })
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
      paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')
    }

    let tempP = paths.sideSeamBack.intersectsY(points.p3.y)[0]
    macro('hd', {
      id: 1,
      from: points.p2,
      to: points.p4,
      y: points.p2.y - sa - 25,
    })
    macro('hd', {
      id: 2,
      from: points.p10,
      to: points.p11,
      y: points.p10.y + sa + 15,
    })
    macro('vd', {
      id: 3,
      from: points.p3,
      to: points.p2,
      x: points.p3.x - sa - 15,
    })
    macro('vd', {
      id: 4,
      from: points.p4,
      to: points.p2,
      x: points.p2.x - sa - 15,
    })
    macro('vd', {
      id: 5,
      from: points.p10,
      to: points.p3,
      x: points.p3.x - sa - 15,
    })
    macro('ld', {
      id: 6,
      from: points.topOfVent,
      to: points.p11,
      d: sa + 15,
    })
    macro('ld', {
      id: 7,
      from: points.p2,
      to: points.p4,
      d: sa + 15,
    })
    macro('ld', {
      id: 8,
      from: points.p5,
      to: tempP,
    })
    macro('ld', {
      id: 9,
      from: points.p3,
      to: tempP,
    })
    macro('ld', {
      id: 10,
      from: points.p5,
      to: points.p2,
      d: +sa + 20,
    })
    macro('ld', {
      id: 11,
      from: points.p4,
      to: points.p11,
      d: -15,
    })
    macro('ld', {
      id: 12,
      from: tempP,
      to: points.p4,
      d: -sa - 20,
    })

    return part
  },
}
