import { base } from './base.mjs'

export const waistband = {
  name: 'sunny.waistband',
  measurements: [],
  optionalMeasurements: [],
  from: base,
  draft: ({
    Point,
    points,
    Path,
    paths,
    macro,
    part,
    options,
    expand,
    store,
    units,
    snippets,
    Snippet,
    complete,
  }) => {
    const l = store.get('waistbandLength')
    const w = store.get('waistbandWidth')

    if (!options.fabricWaistband) {
      return part.hide()
    }

    if (!expand) {
      store.flag.note({
        msg: `sunny:cutWaistband`,
        notes: ['flag:saUnused', 'flag:partHiddenByExpand'],
        replace: {
          width: units(w),
          length: units(l),
        },
        suggest: {
          text: 'flag:show',
          icon: 'expand',
          update: {
            settings: ['expand', 1],
          },
        },
      })

      return part.hide()
    }

    if (complete) {
      paths.fold1 = new Path()
        .move(points.wfold1tr)
        .line(points.wfold1tl)
        .move(points.wfold1br)
        .line(points.wfold1bl)
        .addClass('fabric dashed stroke-sm')

      paths.fold2 = new Path()
        .move(points.wfold2r)
        .line(points.wfold2l)
        .addClass('fabric lashed stroke-sm')
    }

    paths.waistband = new Path()
      .move(points.tl)
      .line(points.wbl)
      .line(points.wbr)
      .line(points.wtr)
      .line(points.tl)
      .close()

    macro('hd', {
      id: 'length',
      from: points.tl,
      to: points.wtr,
      y: 10,
    })

    macro('vd', {
      id: 'width',
      from: points.tl,
      to: points.wbl,
      x: 10,
    })

    store.cutlist.addCut({ cut: 2, identical: true })

    macro('sprinkle', {
      snippet: 'notch',
      on: ['wtlNotch', 'wtrNotch', 'wblNotch', 'wbrNotch'],
    })

    snippets.logo = new Snippet('logo', points.logo)

    macro('title', {
      at: points.title,
      nr: 3,
      title: 'waistband',
      align: 'center',
      scale: 0.8,
    })

    return part
  },
}
