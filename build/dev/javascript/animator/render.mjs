//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $math from "./math.mjs";
import * as $shape from "./shape.mjs";
import { Arc, Circle, Colored, Curve, Dashed, Filled, Line, Point, Polygon } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end, fill, dash) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
    this.fill = fill;
    this.dash = dash;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end, fill, dash) =>
  new RenderPath(points, thickness, color, start, end, fill, dash);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;
export const RenderPath$RenderPath$fill = (value) => value.fill;
export const RenderPath$RenderPath$5 = (value) => value.fill;
export const RenderPath$RenderPath$dash = (value) => value.dash;
export const RenderPath$RenderPath$6 = (value) => value.dash;

class Style extends $CustomType {
  constructor(stroke, fill, dash) {
    super();
    this.stroke = stroke;
    this.fill = fill;
    this.dash = dash;
  }
}

function curve_points(a, b, c) {
  let segments = 48;
  let _pipe = $int.range(
    0,
    segments + 1,
    $List$Empty$const,
    (acc, i) => {
      let t = divideFloat($int.to_float(i), $int.to_float(segments));
      let u = 1.0 - t;
      let x = (((u * u) * a.x) + (((2.0 * u) * t) * b.x)) + ((t * t) * c.x);
      let y = (((u * u) * a.y) + (((2.0 * u) * t) * b.y)) + ((t * t) * c.y);
      return listPrepend(new Point(x, y), acc);
    },
  );
  return $list.reverse(_pipe);
}

function arc_points(c, r, from, to) {
  let sweep = to - from;
  let segments = $int.max(4, $float.round($float.absolute_value(sweep) / 4.0));
  let _pipe = $int.range(
    0,
    segments + 1,
    $List$Empty$const,
    (acc, i) => {
      let angle = from + (divideFloat(
        (sweep * $int.to_float(i)),
        $int.to_float(segments)
      ));
      return listPrepend(
        new Point(
          c.x + (r * $math.cos_deg(angle)),
          c.y + (r * $math.sin_deg(angle)),
        ),
        acc,
      );
    },
  );
  return $list.reverse(_pipe);
}

function points(loop$s) {
  while (true) {
    let s = loop$s;
    if (s instanceof Line) {
      let a = s.start;
      let b = s.end;
      return listPrepend(a, listPrepend(b, $List$Empty$const));
    } else if (s instanceof Circle) {
      let c = s.center;
      let r = s.radius;
      return arc_points(c, r, 0.0, 360.0);
    } else if (s instanceof Arc) {
      let c = s.center;
      let r = s.radius;
      let from = s.from;
      let to = s.to;
      return arc_points(c, r, from, to);
    } else if (s instanceof Curve) {
      let a = s.start;
      let b = s.control;
      let c = s.end;
      return curve_points(a, b, c);
    } else if (s instanceof Polygon) {
      let $ = s.points;
      if ($ instanceof $Empty) {
        return $List$Empty$const;
      } else {
        let ps = $;
        let first = $.head;
        return $list.append(ps, listPrepend(first, $List$Empty$const));
      }
    } else if (s instanceof Colored) {
      let inner = s.shape;
      loop$s = inner;
    } else if (s instanceof Filled) {
      let inner = s.shape;
      loop$s = inner;
    } else {
      let inner = s.shape;
      loop$s = inner;
    }
  }
}

function flatten(loop$s, loop$style) {
  while (true) {
    let s = loop$s;
    let style = loop$style;
    if (s instanceof Colored) {
      let inner = s.shape;
      let c = s.color;
      loop$s = inner;
      loop$style = new Style(
        $option.or(style.stroke, new Some(c)),
        style.fill,
        style.dash,
      );
    } else if (s instanceof Filled) {
      let inner = s.shape;
      let c = s.color;
      loop$s = inner;
      loop$style = new Style(
        style.stroke,
        $option.or(style.fill, new Some(c)),
        style.dash,
      );
    } else if (s instanceof Dashed) {
      let inner = s.shape;
      let d = s.dash;
      loop$s = inner;
      loop$style = new Style(
        style.stroke,
        style.fill,
        $option.or(style.dash, new Some(d)),
      );
    } else {
      return [s, style];
    }
  }
}

/**
 * The RenderPath for path, stroked in default_color unless its shape is
 * wrapped in Colored or Filled.
 */
export function render_path(path, default_color) {
  let $ = flatten(
    path.shape,
    new Style(Option$None$const, Option$None$const, Option$None$const),
  );
  let outline = $[0];
  let style = $[1];
  let _block;
  let $1 = style.stroke;
  let $2 = style.fill;
  if ($1 instanceof Some) {
    let c = $1[0];
    _block = c;
  } else if ($2 instanceof Some) {
    let f = $2[0];
    _block = f;
  } else {
    _block = default_color;
  }
  let color = _block;
  return new RenderPath(
    points(outline),
    path.thickness,
    color,
    path.start,
    path.end,
    $option.unwrap(style.fill, ""),
    $option.unwrap(style.dash, 0.0),
  );
}
