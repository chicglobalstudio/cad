import { frontYoke } from './frontyoke.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const frontSidePanel = {
  from: frontYoke,
  name: 'katherine.frontSidePanel',
  measurements: [],
  plugins: [pathUtilsPlugin],
  options: {},
  draft: ({ macro, options, part, Path, paths, Point, points, sa, Snippet, snippets, store }) => {
    for (let key of Object.keys(paths)) {
      paths[key].hide()
    }

    macro('rmtitle')
    macro('rmminiscale')
    macro('rmad')
    delete snippets.logo

    const po = options.paperlessOffset

    const pleatWidth = paths.frontPanelBottom.length() / 3
    const rho = points.frontBottomSideRotated.angle(points.ccfSideBottom)
    const theta = rho + 90
    const phi = 90 - rho
    points.origin = new Point(0, 0)

    const xshift = -pleatWidth

    paths.frontPanelFront = paths.frontSideFlared.reverse().unhide().rotate(phi, points.origin)
    paths.frontYokeBottom = paths.frontYokeBottom.rotate(phi, points.origin).hide()
    paths.frontSkirtSide2 = paths.frontSkirtSide.rotate(phi, points.origin).hide()
    paths.frontPanelBottom2 = paths.frontPanelBottom.rotate(phi, points.origin).hide()
    points.frontYokeBottomRear2 = points.frontYokeBottomRear.rotate(phi, points.origin)
    points.sideSeatR2 = points.sideSeatR.rotate(phi, points.origin)
    points.sideBottomR2 = points.sideBottomR.rotate(phi, points.origin)
    points.ccfSideBottom2 = points.ccfSideBottom.rotate(phi, points.origin)
    points.frontBottomSideRotated2 = points.frontBottomSideRotated.rotate(phi, points.origin)

    points.yb1 = paths.frontYokeBottom.shiftFractionAlong(5 / 6)
    points.yb2 = paths.frontYokeBottom.shiftFractionAlong(1 / 2)
    points.fpb1 = paths.frontPanelBottom2.shiftFractionAlong(5 / 6)
    points.fpb2 = paths.frontPanelBottom2.shiftFractionAlong(1 / 2)

    const [ybr, ybf] = paths.frontYokeBottom.split(points.yb1)
    paths.fpTop1 = ybf.reverse().hide()
    paths.fpTop2 = ybr.translate(2 * xshift, 0)

    points.yb1b = points.yb1.translate(xshift, 0)
    points.yb1c = points.yb1.translate(2 * xshift, 0)
    points.yb2b = points.yb2.translate(2 * xshift, 0)
    points.ybr = points.frontYokeBottomRear2.translate(2 * xshift, 0)

    const [ybr2, ybm] = paths.fpTop2.split(points.yb2b)
    paths.fpTop2 = ybm.reverse().hide()
    paths.fpTop3 = ybr2
      .translate(2 * xshift, 0)
      .reverse()
      .hide()
    points.yb2c = points.yb2b.translate(xshift, 0)
    points.yb2d = points.yb2b.translate(2 * xshift, 0)
    points.frontPanelTopRear = points.ybr.translate(2 * xshift, 0)
    paths.frontPanelSide = paths.frontSkirtSide2.translate(4 * xshift, 0).unhide()
    points.sideSeatRc = points.sideSeatR2.translate(4 * xshift, 0)
    points.sideBottomRc = points.sideBottomR2.translate(4 * xshift, 0)
    const [fpb1r, fpb1f] = paths.frontPanelBottom2.split(points.fpb1)
    paths.fpBottom1 = fpb1f // .hide()
    paths.fpBottom2 = fpb1r.translate(2 * xshift, 0)
    points.fpb2b = points.fpb2.translate(2 * xshift, 0)
    points.fpb1c = points.fpb1.translate(2 * xshift, 0)
    points.sideBottomRb = points.sideBottomR.translate(2 * xshift, 0)

    const [fpb2f, fpb2r] = paths.fpBottom2.split(points.fpb2b)
    paths.fpBottom2 = fpb2r.hide()
    paths.fpBottom3 = fpb2f.translate(2 * xshift, 0).hide()
    points.fpb2c = points.fpb2b.translate(xshift, 0)
    points.fpb2d = points.fpb2b.translate(2 * xshift, 0)

    points.fpb1b = points.fpb1.translate(xshift, 0)

    paths.fpTop = paths.fpTop1
      .line(points.yb1c)
      .join(paths.fpTop2)
      .line(points.yb2d)
      .join(paths.fpTop3)
    paths.fpBottom = paths.fpBottom3
      .unhide()
      .line(points.fpb2c)
      .join(paths.fpBottom2)
      .line(points.fpb1b)
      .join(paths.fpBottom1)

    paths.folds = new Path()
      .move(points.yb1b)
      .line(points.fpb1b)
      .move(points.yb1c)
      .line(points.fpb1c)
      .move(points.yb2c)
      .line(points.fpb2c)
      .move(points.yb2d)
      .line(points.fpb2d)
      .addClass('note help')

    paths.pleats = new Path()
      .move(points.yb1)
      .line(points.fpb1)
      .move(points.yb2b)
      .line(points.fpb2b)
      .addClass('dashed note')

    macro('pleat', {
      to: points.yb1c,
      from: points.yb1,
      reverse: true,
      id: 'p1',
    })

    macro('pleat', {
      to: points.yb2d,
      from: points.yb2b,
      reverse: true,
      id: 'p2',
    })

    if (sa) {
      const hem = store.get('sarah.hem')
      paths.hem = paths.fpBottom.offset(hem).addClass('help')
      paths.sa = macro('sa', {
        paths: ['frontPanelFront', 'fpTop', 'frontPanelSide', { p: 'fpBottom', offset: hem + sa }],
      })
    }

    points.glTop = points.yb2c.shiftFractionTowards(points.yb2d, 0.5)
    points.glBottom = points.fpb2c.shiftFractionTowards(points.fpb2d, 0.5)
    points.glTop = points.glTop.shiftTowards(points.glBottom, po)
    points.glBottom = points.glBottom.shiftTowards(points.glTop, po)

    macro('grainline', {
      to: points.glTop,
      from: points.glBottom,
    })

    points.logo = points.yb1c.shiftFractionTowards(points.fpb1c, 1 / 3)
    snippets.logo = new Snippet('logo', points.logo).rotate(-90)

    points.miniscale = points.yb1c.shiftFractionTowards(points.fpb1c, 2 / 3)
    macro('miniscale', { at: points.miniscale, rotate: -90 })

    points.title = points.ccfSideBottom.shiftFractionTowards(points.sideBottomRc, 0.5)

    macro('title', {
      at: points.title,
      nr: 4,
      title: 'frontSidePanel',
      align: 'center',
      rotation: -90,
      scale: 0.8,
    })

    macro('hd', {
      from: points.frontPanelTopRear,
      to: points.yb2d,
      y: points.yb2d.y - po,
      id: 'fpTop3',
    })

    macro('hd', {
      from: points.frontPanelTopRear,
      to: points.ccfSideBottom2,
      y: points.frontPanelTopRear.y,
      id: 'fpTop',
    })

    macro('hd', {
      from: points.sideSeatRc,
      to: points.ccfSideBottom2,
      y: points.sideSeatRc.y,
      id: 'fpTopSeat',
    })

    macro('hd', {
      from: points.sideBottomRc,
      to: points.frontBottomSideRotated2,
      y: points.frontBottomSideRotated2.y - po,
      id: 'fpBottom',
    })

    macro('hd', {
      from: points.yb1,
      to: points.ccfSideBottom2,
      y: points.ccfSideBottom2.y - po,
      id: 'fpTop2',
    })

    macro('hd', {
      from: points.yb2b,
      to: points.yb1c,
      y: points.yb1c.y - po,
      id: 'fpTop1',
    })

    macro('hd', {
      from: points.yb2d,
      to: points.yb2b,
      y: points.ccfSideBottom2.y - po,
      id: 'pleat',
    })

    macro('hd', {
      from: points.yb1b,
      to: points.yb1,
      y: points.ccfSideBottom2.y - po,
      id: 'hpleat',
    })

    macro('vd', {
      id: 'frontPanelFront',
      from: points.ccfSideBottom2,
      to: points.frontBottomSideRotated2,
      x: points.ccfSideBottom2.x + po,
    })

    macro('vd', {
      id: 'frontPanelSide',
      from: points.sideBottomRc,
      to: points.frontPanelTopRear,
      x: points.frontPanelTopRear.x + po,
    })

    macro('vd', {
      id: 'frontPanelSideSeat',
      from: points.sideBottomRc,
      to: points.sideSeatRc,
      x: points.sideSeatRc.x + po,
    })

    macro('hd', {
      id: 'fpBottom3',
      from: points.sideBottomRc,
      to: points.fpb2d,
      y: points.fpb2d.y + po,
    })

    macro('hd', {
      id: 'fpBottom2',
      from: points.fpb2b,
      to: points.fpb1c,
      y: points.fpb1c.y + po,
    })

    macro('hd', {
      id: 'fpBottom1',
      from: points.fpb1,
      to: points.frontBottomSideRotated2,
      y: points.frontBottomSideRotated2.y + po,
    })

    return part
  },
}
