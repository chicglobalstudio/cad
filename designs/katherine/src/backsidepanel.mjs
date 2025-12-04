import { backYoke } from './backyoke.mjs'

export const backSidePanel = {
  from: backYoke,
  name: 'katherine.backSidePanel',
  measurements: [],
  options: {},
  draft: ({
    absoluteOptions,
    complete,
    expand,
    macro,
    measurements,
    options,
    paperless,
    part,
    Path,
    paths,
    Point,
    points,
    sa,
    Snippet,
    snippets,
    store,
  }) => {
    for (let key of Object.keys(paths)) {
      paths[key].hide()
    }

    macro('rmtitle')
    macro('rmminiscale')
    macro('rmad')
    delete snippets.logo

    const po = options.paperlessOffset

    const pleatWidth = paths.backPanelBottom.length() / 3
    const theta = 90 - points.backBottomSideRotated.angle(points.ccbSideBottom)
    points.origin = new Point(0, 0)

    const xshift = pleatWidth

    paths.backPanelBack = paths.backSideFlared.reverse().unhide().rotate(theta, points.origin)
    paths.backYokeBottom = paths.backYokeBottom.rotate(theta, points.origin).hide()
    paths.backSkirtSide2 = paths.backSkirtSide.rotate(theta, points.origin).hide()
    paths.backPanelBottom2 = paths.backPanelBottom.rotate(theta, points.origin).reverse().hide()
    points.backYokeBottomRear2 = points.backYokeBottomRear.rotate(theta, points.origin)
    points.sideSeatR2 = points.sideSeatR.rotate(theta, points.origin)
    points.sideBottomR2 = points.sideBottomR.rotate(theta, points.origin)
    points.ccbSideBottom2 = points.ccbSideBottom.rotate(theta, points.origin)
    points.backBottomSideRotated2 = points.backBottomSideRotated.rotate(theta, points.origin)

    points.yb1 = paths.backYokeBottom.shiftFractionAlong(1 / 6)
    points.yb2 = paths.backYokeBottom.shiftFractionAlong(1 / 2)
    points.bpb1 = paths.backPanelBottom2.shiftFractionAlong(1 / 6)
    points.bpb2 = paths.backPanelBottom2.shiftFractionAlong(1 / 2)

    const [ybr, ybf] = paths.backYokeBottom.split(points.yb1)
    paths.bpTop1 = ybr.reverse() // .hide()
    paths.bpTop2 = ybf.hide()

    points.yb1b = points.yb1.translate(xshift, 0)
    points.yb1c = points.yb1.translate(2 * xshift, 0)
    points.yb2b = points.yb2.translate(2 * xshift, 0)
    points.ybr = points.backYokeBottomRear2.translate(2 * xshift, 0)

    const [ybr2, ybm] = paths.bpTop2.split(points.yb2)
    paths.bpTop3 = ybm
      .reverse()
      .translate(4 * xshift, 0)
      .hide()
    paths.bpTop2 = ybr2.translate(2 * xshift, 0).reverse()
    // .hide()
    points.yb2c = points.yb2b.translate(xshift, 0)
    points.yb2d = points.yb2b.translate(2 * xshift, 0)
    points.backPanelTopRear = points.ybr.translate(2 * xshift, 0)

    paths.bpTop = paths.bpTop3
      .line(points.yb2c)
      .join(paths.bpTop2)
      .line(points.yb1)
      .join(paths.bpTop1)

    paths.backPanelSide = paths.backSkirtSide2.translate(4 * xshift, 0).unhide()
    points.sideSeatRc = points.sideSeatR2.translate(4 * xshift, 0)
    points.sideBottomRc = points.sideBottomR2.translate(4 * xshift, 0)
    const [bpb1f, bpb1r] = paths.backPanelBottom2.split(points.bpb1)
    paths.bpBottom1 = bpb1f //.hide()
    paths.bpBottom2 = bpb1r.translate(2 * xshift, 0)
    points.bpb2b = points.bpb2.translate(2 * xshift, 0)
    points.bpb1c = points.bpb1.translate(2 * xshift, 0)
    points.sideBottomRb = points.sideBottomR.translate(2 * xshift, 0)

    const [bpb2r, bpb2f] = paths.bpBottom2.split(points.bpb2b)
    paths.bpBottom2 = bpb2r //.hide()
    paths.bpBottom3 = bpb2f.translate(2 * xshift, 0) //.hide()
    points.bpb2c = points.bpb2b.translate(xshift, 0)
    points.bpb2d = points.bpb2b.translate(2 * xshift, 0)

    points.bpb1b = points.bpb1.translate(xshift, 0)

    paths.bpBottom = paths.bpBottom1
      .line(points.bpb1c)
      .join(paths.bpBottom2)
      .line(points.bpb2d)
      .join(paths.bpBottom3)

    paths.folds = new Path()
      .move(points.yb1)
      .line(points.bpb1)
      .move(points.yb1b)
      .line(points.bpb1b)
      .move(points.yb2b)
      .line(points.bpb2b)
      .move(points.yb2c)
      .line(points.bpb2c)
      .addClass('note help')

    paths.pleats = new Path()
      .move(points.yb1c)
      .line(points.bpb1c)
      .move(points.yb2d)
      .line(points.bpb2d)
      .addClass('dashed note')

    macro('pleat', {
      from: points.yb1c,
      to: points.yb1,
      id: 'p1',
    })

    macro('pleat', {
      from: points.yb2d,
      to: points.yb2b,
      id: 'p2',
    })

    if (sa) {
      const hem = store.get('sarah.hem')
      paths.hem = paths.bpBottom.offset(hem).addClass('help')
      paths.sa = macro('sa', {
        paths: ['backPanelBack', { p: 'bpBottom', offset: hem + sa }, 'backPanelSide', 'bpTop'],
      })
    }

    points.glTop = points.yb2c.shiftFractionTowards(points.yb2d, 0.5)
    points.glBottom = points.bpb2c.shiftFractionTowards(points.bpb2d, 0.5)
    points.glTop = points.glTop.shiftTowards(points.glBottom, po)
    points.glBottom = points.glBottom.shiftTowards(points.glTop, po)

    macro('grainline', {
      from: points.glTop,
      to: points.glBottom,
    })

    points.logo = points.yb1c.shiftFractionTowards(points.bpb1c, 1 / 3)
    snippets.logo = new Snippet('logo', points.logo).rotate(90)

    points.miniscale = points.yb1c.shiftFractionTowards(points.bpb1c, 2 / 3)
    macro('miniscale', { at: points.miniscale, rotate: 90 })

    points.title = points.ccbSideBottom.shiftFractionTowards(points.sideBottomRc, 0.5)

    macro('title', {
      at: points.title,
      nr: 7,
      title: 'backSidePanel',
      align: 'center',
      rotation: 90,
      scale: 0.8,
    })

    macro('hd', {
      to: points.backPanelTopRear,
      from: points.yb2d,
      y: points.yb2d.y - po,
      id: 'bpTop3',
    })

    macro('hd', {
      to: points.backPanelTopRear,
      from: points.ccbSideBottom2,
      y: points.backPanelTopRear.y,
      id: 'bpTop',
    })

    macro('hd', {
      to: points.sideSeatRc,
      from: points.ccbSideBottom2,
      y: points.sideSeatRc.y,
      id: 'bpTopSeat',
    })

    macro('hd', {
      to: points.sideBottomRc,
      from: points.backBottomSideRotated2,
      y: points.backBottomSideRotated2.y - po,
      id: 'bpBottom',
    })

    macro('hd', {
      to: points.yb1,
      from: points.ccbSideBottom2,
      y: points.ccbSideBottom2.y - po,
      id: 'bpTop2',
    })

    macro('hd', {
      to: points.yb2b,
      from: points.yb1c,
      y: points.yb1c.y - po,
      id: 'bpTop1',
    })

    macro('hd', {
      to: points.yb2d,
      from: points.yb2b,
      y: points.ccbSideBottom2.y - po,
      id: 'pleat',
    })

    macro('hd', {
      to: points.yb1b,
      from: points.yb1,
      y: points.ccbSideBottom2.y - po,
      id: 'hpleat',
    })

    macro('vd', {
      id: 'backPanelBack',
      from: points.ccbSideBottom2,
      to: points.backBottomSideRotated2,
      x: points.ccbSideBottom2.x + po,
    })

    macro('vd', {
      id: 'backPanelSide',
      from: points.sideBottomRc,
      to: points.backPanelTopRear,
      x: points.backPanelTopRear.x + po,
    })

    macro('vd', {
      id: 'backPanelSideSeat',
      from: points.sideBottomRc,
      to: points.sideSeatRc,
      x: points.sideSeatRc.x + po,
    })

    macro('hd', {
      id: 'bpBottom3',
      to: points.sideBottomRc,
      from: points.bpb2d,
      y: points.bpb2d.y + po,
    })

    macro('hd', {
      id: 'bpBottom2',
      to: points.bpb2b,
      from: points.bpb1c,
      y: points.bpb1c.y + po,
    })

    macro('hd', {
      id: 'bpBottom1',
      to: points.bpb1,
      from: points.backBottomSideRotated2,
      y: points.backBottomSideRotated2.y + po,
    })

    return part
  },
}
