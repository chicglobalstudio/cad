import { cbqc, pctBasedOn } from '@freesewing/core'
import { basepoints } from './basepoints.mjs'

import { createOvalControlPoint, createOvalPoint, pathsInsidePath } from './shared.mjs'

export const pocketFront = {
  name: 'crux.pocketfront',
  from: basepoints,
  options: {},
  draft: ({
    options,
    Point,
    points,
    Path,
    paths,
    Snippet,
    snippets,
    sa,
    store,
    measurements,
    complete,
    macro,
    part,
  }) => {
    const waist = store.get('waist')

    paths.pocketSeam.unhide()

    paths.frontseam = paths.waistSeamFront
      .join(paths.fly)
      .join(paths.crotchSeamFront)
      .join(paths.gussetFront)
      .join(paths.insideSeamFront)
      .join(paths.legSeamFront)
      .join(paths.sideSeamFront)
      // .join(paths.pocketSeam)
      .close()
      .attr('class', 'lining')
      .hide()

    const segments = store.get('pocketSegments')

    console.log({ s: JSON.parse(JSON.stringify(segments)) })

    const colors = ['note', 'lining', 'canvas', 'mark', 'various']
    if (segments.length > 0) {
      for (let i = 0; i < segments.length; i++) {
        if (segments[i].inside) {
          paths['segment1_' + i] = segments[i].path
            .clone()
            .addClass('stroke-lg ' + colors[i])
            .unhide()
        }
      }
    }

    // const colors = ['note', 'lining', 'canvas', 'mark', 'various']
    // if (segments.length > 0) {
    //   for (let i = 0; i < segments.length; i++) {
    //     paths['segment1_' + i] = segments[i].parent
    //       .clone()
    //       .addClass('stroke-lg ' + colors[i])
    //       .unhide()
    //     paths['segment2_' + i] = segments[i].path
    //       .clone()
    //       .addClass('stroke-lg ' + colors[i])
    //       .unhide()
    //   }
    // }

    console.log({ poo: JSON.parse(JSON.stringify(points)), poa: JSON.parse(JSON.stringify(paths)) })

    return part

    snippets.right = new Snippet('notch', points.gussetTopRight)
    snippets.left = new Snippet('notch', points.gussetTopLeft)
    snippets.top = new Snippet('notch', points.mirroredGussetBottom)
    snippets.bottom = new Snippet('notch', points.gussetBottom)

    points.gridAnchor = points.gussetTopRight.clone()

    store.cutlist.addCut({ cut: 1, from: 'fabric' })

    points.logo = points.gussetTopMiddle.clone()

    points.title = points.logo.shift(90, gussetWidth * 0.5)
    macro('title', {
      nr: 3,
      at: points.title,
      title: 'gusset',
      align: 'center',
      scale: 0.5,
      rotation: 90,
    })

    macro('grainline', {
      from: points.gl2,
      to: points.gl1,
    })

    if (sa) {
      paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')
    }
    console.log({ za: JSON.parse(JSON.stringify(paths)) })

    return part
  },
}
