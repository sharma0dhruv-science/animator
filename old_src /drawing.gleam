//// Drawing a program: call its draw function on the shape slider's value and
//// convert the list it returns into the Paths the animator renders.
////
//// The user's integers become the Float fields the geometry needs.

import errors.{type EvalError, BadDrawing, PathLimit}
import evaluator.{type GlobalFrame, type Value, VData, VInt, VList}
import gleam/int
import gleam/list
import gleam/result
import limits
import shape.{
  type Path, type Point, type Shape, Arc, Circle, Colored, Curve, Dashed, Filled,
  Line, Path, Point, Polygon,
}

/// Call the program's draw function on shape_slider, returning its list of
/// paths or the evaluation error, so the app can show failures.
pub fn try_draw(
  shape_slider: Int,
  global: GlobalFrame,
) -> Result(List(Path), EvalError) {
  case evaluator.run("draw", [VInt(shape_slider)], global) {
    Ok(VList(items)) ->
      // The step allowance bounds what evaluation can build, but the
      // renderer redraws every path each frame, so a finished drawing is
      // also capped.
      case list.length(items) > limits.path_limit {
        True -> Error(PathLimit)
        False -> list.try_map(items, to_path)
      }
    Ok(_) -> Error(BadDrawing("return value of draw is not a list"))
    Error(err) -> Error(err)
  }
}

fn to_path(v: Value) -> Result(Path, EvalError) {
  case v {
    VData("Path", [shape, VInt(start), VInt(end), VInt(thickness)]) -> {
      use s <- result.try(to_shape(shape))
      Ok(Path(
        s,
        int.to_float(start),
        int.to_float(end),
        int.to_float(thickness),
      ))
    }
    _ -> Error(BadDrawing("some element is not a well-formed path"))
  }
}

fn to_shape(v: Value) -> Result(Shape, EvalError) {
  case v {
    VData("Line", [start, end]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(end))
      Ok(Line(a, b))
    }
    // ── Extension shapes ──
    VData("Circle", [center, radius]) -> {
      use c <- result.try(to_point(center))
      use r <- result.try(to_radius(radius, "Circle"))
      Ok(Circle(c, r))
    }
    VData("Arc", [center, radius, VInt(from), VInt(to)]) -> {
      use c <- result.try(to_point(center))
      use r <- result.try(to_radius(radius, "Arc"))
      Ok(Arc(c, r, int.to_float(from), int.to_float(to)))
    }
    VData("Arc", _) ->
      Error(BadDrawing("an Arc's from and to angles must be Ints (degrees)"))
    VData("Curve", [start, control, end]) -> {
      use a <- result.try(to_point(start))
      use b <- result.try(to_point(control))
      use c <- result.try(to_point(end))
      Ok(Curve(a, b, c))
    }
    VData("Polygon", [VList(items)]) ->
      case items {
        [_, _, ..] -> {
          use points <- result.try(list.try_map(items, to_point))
          Ok(Polygon(points))
        }
        _ -> Error(BadDrawing("a Polygon needs at least two Points"))
      }
    VData("Polygon", _) -> Error(BadDrawing("a Polygon takes a list of Points"))
    // ── Extension style wrappers ──
    VData("Colored", [inner, color]) -> {
      use s <- result.try(to_shape(inner))
      use c <- result.try(to_color(color))
      Ok(Colored(s, c))
    }
    VData("Filled", [inner, color]) -> {
      use s <- result.try(to_shape(inner))
      use c <- result.try(to_color(color))
      Ok(Filled(s, c))
    }
    VData("Dashed", [inner, VInt(dash)]) -> {
      use s <- result.try(to_shape(inner))
      Ok(Dashed(s, int.to_float(int.max(dash, 0))))
    }
    VData("Dashed", _) ->
      Error(BadDrawing("Dashed takes a shape and a dash length (an Int)"))
    _ -> Error(BadDrawing("a Path's shape must be a recognized shape"))
  }
}

// A radius: a non-negative Int.
fn to_radius(v: Value, shape_name: String) -> Result(Float, EvalError) {
  case v {
    VInt(r) if r >= 0 -> Ok(int.to_float(r))
    VInt(_) -> Error(BadDrawing("a " <> shape_name <> "'s radius can't be negative"))
    _ -> Error(BadDrawing("a " <> shape_name <> "'s radius must be an Int"))
  }
}

// A color value (Rgb or Hsl) as a CSS colour string. Channels out of range are
// clamped, and a hue wraps around the color wheel.
fn to_color(v: Value) -> Result(String, EvalError) {
  case v {
    VData("Rgb", [VInt(r), VInt(g), VInt(b)]) ->
      Ok(
        "rgb("
        <> channel(r, 255)
        <> ", "
        <> channel(g, 255)
        <> ", "
        <> channel(b, 255)
        <> ")",
      )
    VData("Hsl", [VInt(h), VInt(s), VInt(l)]) ->
      Ok(
        "hsl("
        <> int.to_string({ h % 360 + 360 } % 360)
        <> ", "
        <> channel(s, 100)
        <> "%, "
        <> channel(l, 100)
        <> "%)",
      )
    _ -> Error(BadDrawing("a color must be Rgb(r, g, b) or Hsl(h, s, l) of Ints"))
  }
}

fn channel(n: Int, max: Int) -> String {
  int.to_string(int.clamp(n, 0, max))
}

fn to_point(v: Value) -> Result(Point, EvalError) {
  case v {
    VData("Point", [VInt(x), VInt(y)]) ->
      Ok(Point(int.to_float(x), int.to_float(y)))
    _ -> Error(BadDrawing("expected a Point"))
  }
}
