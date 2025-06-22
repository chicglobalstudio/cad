function draft_path194(
  Path,
  Point,
  paths,
  points,
  measurements,
  options,
  utils,
  macro,
  store,
  part
) {
  // Path: path194
  const scaling_path194 = (-1 * store.get('pocketWidth')) / (81.419 - 30.1638)
  points.path194_p2 = new Point(30.1638 * scaling_path194, 181.4612 * scaling_path194)
  points.path194_p3_cp1 = new Point(30.584 * scaling_path194, 195.7832 * scaling_path194)
  points.path194_p3_cp2 = new Point(28.5768 * scaling_path194, 205.356 * scaling_path194)
  points.path194_p3_ep = new Point(25.317 * scaling_path194, 220.5554 * scaling_path194)
  points.path194_p4_cp1 = new Point(23.0427 * scaling_path194, 249.2232 * scaling_path194)
  points.path194_p4_cp2 = new Point(52.5555 * scaling_path194, 255.0394 * scaling_path194)
  points.path194_p4_ep = new Point(72.7078 * scaling_path194, 241.9014 * scaling_path194)
  points.path194_p5_cp1 = new Point(76.9389 * scaling_path194, 239.571 * scaling_path194)
  points.path194_p5_cp2 = new Point(79.2694 * scaling_path194, 228.8256 * scaling_path194)
  points.path194_p5_ep = new Point(81.4191 * scaling_path194, 217.1457 * scaling_path194)
  points.path194_p6 = new Point(81.4191 * scaling_path194, 179.3808 * scaling_path194)
  points.path194_p1 = new Point(
    30.1638 * scaling_path194,
    points.path194_p6.y - store.get('pocketOpeningHeight')
  )

  paths.path194 = new Path()
    .move(points.path194_p1)
    .line(points.path194_p2)
    .curve(points.path194_p3_cp1, points.path194_p3_cp2, points.path194_p3_ep)
    .curve(points.path194_p4_cp1, points.path194_p4_cp2, points.path194_p4_ep)
    .curve(points.path194_p5_cp1, points.path194_p5_cp2, points.path194_p5_ep)
    .line(points.path194_p6)
}

export { draft_path194 }
