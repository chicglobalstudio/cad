import about from '../about.json' with { type: 'json' }

const capFirst = (string) => string.charAt(0).toUpperCase() + string.slice(1)

export const plugin = {
  name: about.id,
  version: about.version,
  macros: {
    transform: function ({
      transform = Object.freeze({ rotate: 'rotate', translate: 'translate', scale: 'scale' }),
      deltaX = 0,
      deltaY = 0,
      angle = 0,
      center = new this.Point(0, 0),
      fraction = 1,
      clone = true,
      points = [],
      paths = [],
      prefix = 'transformed',
      nameFormat = undefined,
    }) {
      for (const pathId of paths) {
        // Make sure the path exists
        if (this.paths[pathId]) {
          const path = clone ? this.paths[pathId].clone() : this.paths[pathId]

          const newId = clone
            ? typeof nameFormat == 'function'
              ? nameFormat(pathId, 'path')
              : `${prefix}${capFirst(pathId)}`
            : pathId

          switch (transform) {
            case 'rotate':
              this.paths[newId] = path.rotate(angle, center)
              break
            case 'translate':
              this.paths[newId] = path.translate(deltaX, deltaY)
              break
            case 'scale':
              for (const op of path.ops) {
                switch (op.type) {
                  case 'curve':
                    op.cp1 = op.cp1.shiftFractionTowards(center, (fraction - 1) * -1)
                    op.cp2 = op.cp2.shiftFractionTowards(center, (fraction - 1) * -1)
                  case 'move':
                  case 'line':
                    op.to = op.to.shiftFractionTowards(center, (fraction - 1) * -1)
                }
              }
              this.paths[newId] = path
          }
        }
      }

      for (const pointId of points) {
        // Make sure the point exists
        if (this.points[pointId]) {
          const point = clone ? this.points[pointId].clone() : this.points[pointId]

          const newId = clone
            ? typeof nameFormat == 'function'
              ? nameFormat(pointId, 'point')
              : `${prefix}${capFirst(pointId)}`
            : pointId

          switch (transform) {
            case 'rotate':
              this.points[newId] = point.rotate(angle, center)
              break
            case 'translate':
              this.points[newId] = point.translate(deltaX, deltaY)
              break
            case 'scale':
              this.points[newId] = point.shiftFractionTowards(center, (fraction - 1) * -1)
              break
          }
        }
      }
    },
  },
}

// More specifically named exports
export const transformPlugin = plugin
export const pluginTransform = plugin
