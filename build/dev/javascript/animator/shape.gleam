//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

pub type Shape {
  Line(start: Point, end: Point)
  // ── Extension: curved and closed shapes ──
  // A full circle, traced clockwise from its rightmost point.
  Circle(center: Point, radius: Float)
  // Part of a circle from angle `from` to angle `to`, in degrees (0 = right,
  // 90 = down). The pen runs backward if to < from.
  Arc(center: Point, radius: Float, from: Float, to: Float)
  // A quadratic Bezier curve from start to end, pulled toward control.
  Curve(start: Point, control: Point, end: Point)
  // A closed outline through points, returning to the first.
  Polygon(points: List(Point))
  // ── Extension: style wrappers around another shape ──
  // Stroke the inner shape in color (a CSS colour string).
  Colored(shape: Shape, color: String)
  // Fill the inner shape with color; the fill fades in as the outline draws.
  Filled(shape: Shape, color: String)
  // Draw the inner shape's outline as dashes `dash` units long.
  Dashed(shape: Shape, dash: Float)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
