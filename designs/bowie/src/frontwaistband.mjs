import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const frontWaistband = {
  from: base,
  name: 'bowie.frontWaistband',
  hide: { from: true },
  plugins: [pathUtilsPlugin],
  draft: ({
    part,
    options,
    paths,
    Path,
    points,
    macro,
    expand,
    sa,
    complete,
    paperless,
    snippets,
    Snippet,
  }) => {
    const debug = options.debug
    const closeDarts = options.closeDarts
    const [sfTop, sftCp, sfwbCp, sfwBottom, frontDartLeft, fdlCp, sideFrontTop] = [
      'sfTop',
      'sftCp',
      'sfwbCp',
      'sfwBottom',
      'frontDartLeft',
      'fdlCp',
      'sideFrontTop',
    ].map((key) => `${key}${closeDarts ? 'Closed' : ''}`)

    paths.frontWaistband = new Path()
      .move(points.cfTop)
      .curve(points.cftCp, points.fdrCp, points.frontDartRight)
      .noop('frontDart')
      .join(paths[sideFrontTop])
      .curve(points[sfwbCp], points.cfwbCp, points.cfwBottom)

    if (closeDarts)
      paths.frontWaistband = paths.frontWaistband.insop(
        'frontDart',
        new Path().move(points[frontDartLeft])
      )
    else
      paths.frontWaistband = paths.frontWaistband.insop(
        'frontDart',
        new Path()
          .move(points.frontDartRight)
          .line(points.frontDartBottom)
          .line(points.frontDartLeft)
      )

    if (sa) {
      paths.fwSa = macro('sa', {
        paths: [paths.frontWaistband, null],
      }).unhide()
    }

    const cfd = points.cfTop.dist(points.cfwBottom)
    points.fwtitle = points.cfTop.translate(-cfd, (cfd * 2) / 3)

    points.fwlogo = points.fwtitle.shift(90, cfd / 3)
    snippets.logo = new Snippet('logo', points.fwlogo).scale(0.5)

    macro('title', {
      at: points.fwtitle,
      nr: 2,
      title: 'frontWaistband',
      align: 'center',
      scale: 0.8,
    })

    if (!paperless && complete) {
      points.miniscale = points.fwtitle.shift(0, cfd / 2)

      macro('miniscale', { at: points.miniscale })
    }

    if (expand) {
      macro('grainline', {
        to: paths.frontWaistband.start(),
        from: paths.frontWaistband.end(),
        grainline: true,
      })
      macro('mirror', {
        mirror: [paths.frontWaistband.start(), paths.frontWaistband.end()],
        paths: sa ? ['frontWaistband', 'fwSa'] : ['frontWaistband'],
        clone: true,
      })
    } else {
      macro('cutOnFold', { to: paths.frontWaistband.start(), from: paths.frontWaistband.end() })
      paths.frontWaistband = paths.frontWaistband.line(paths.frontWaistband.start())
    }
    return part
  },
}
