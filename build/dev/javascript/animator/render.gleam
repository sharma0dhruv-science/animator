//// Convert each shape into a list of points called a RenderPath.

import gleam/float
import gleam/int
import gleam/list
import gleam/option.{type Option, None, Some}
import math
import shape.{
  type Path, type Point, type Shape, Arc, Circle, Colored, Curve, Dashed, Filled,
  Line, Point, Polygon,
}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
    // Extension: the fill colour ("" for no fill), which fades in as the
    // outline draws, and the dash length (0.0 for a solid line).
    fill: String,
    dash: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

/// The RenderPath for path, stroked in default_color unless its shape is
/// wrapped in Colored or Filled.
pub fn render_path(path: Path, default_color: String) -> RenderPath {
  let #(outline, style) = flatten(path.shape, Style(None, None, None))
  // An outline with no colour of its own takes its fill's colour, if any.
  let color = case style.stroke, style.fill {
    Some(c), _ -> c
    None, Some(f) -> f
    None, None -> default_color
  }
  RenderPath(
    points(outline),
    path.thickness,
    color,
    path.start,
    path.end,
    option.unwrap(style.fill, ""),
    option.unwrap(style.dash, 0.0),
  )
}

// The styles collected from a shape's wrappers. The outermost wrapper of each
// kind wins, so a style can be overridden by wrapping the shape again.
type Style {
  Style(stroke: Option(String), fill: Option(String), dash: Option(Float))
}

// Strip the style wrappers off a shape, returning the bare outline and the styles.
fn flatten(s: Shape, style: Style) -> #(Shape, Style) {
  case s {
    Colored(inner, c) ->
      flatten(inner, Style(..style, stroke: option.or(style.stroke, Some(c))))
    Filled(inner, c) ->
      flatten(inner, Style(..style, fill: option.or(style.fill, Some(c))))
    Dashed(inner, d) ->
      flatten(inner, Style(..style, dash: option.or(style.dash, Some(d))))
    _ -> #(s, style)
  }
}

// The polyline that the pen follows to draw an outline.
fn points(s: Shape) -> List(Point) {
  case s {
    Line(a, b) -> [a, b]
    Circle(c, r) -> arc_points(c, r, 0.0, 360.0)
    Arc(c, r, from, to) -> arc_points(c, r, from, to)
    Curve(a, b, c) -> curve_points(a, b, c)
    Polygon([first, ..] as ps) -> list.append(ps, [first])
    Polygon([]) -> []
    // Wrappers are removed by flatten before points is called.
    Colored(inner, _) | Filled(inner, _) | Dashed(inner, _) -> points(inner)
  }
}

// Points along a circle of radius r around c, from angle `from` to `to` (degrees).
// About one segment per 4 degrees keeps even large circles smooth.
fn arc_points(c: Point, r: Float, from: Float, to: Float) -> List(Point) {
  let sweep = to -. from
  let segments = int.max(4, float.round(float.absolute_value(sweep) /. 4.0))
  int.range(0, segments + 1, [], fn(acc, i) {
    let angle = from +. sweep *. int.to_float(i) /. int.to_float(segments)
    [Point(c.x +. r *. math.cos_deg(angle), c.y +. r *. math.sin_deg(angle)), ..acc]
  })
  |> list.reverse
}

// Points along the quadratic Bezier curve from a to c pulled toward b.
fn curve_points(a: Point, b: Point, c: Point) -> List(Point) {
  let segments = 48
  int.range(0, segments + 1, [], fn(acc, i) {
    let t = int.to_float(i) /. int.to_float(segments)
    let u = 1.0 -. t
    let x = u *. u *. a.x +. 2.0 *. u *. t *. b.x +. t *. t *. c.x
    let y = u *. u *. a.y +. 2.0 *. u *. t *. b.y +. t *. t *. c.y
    [Point(x, y), ..acc]
  })
  |> list.reverse
}
