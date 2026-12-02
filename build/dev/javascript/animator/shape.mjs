//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class Circle extends $CustomType {
  constructor(center, radius) {
    super();
    this.center = center;
    this.radius = radius;
  }
}
export const Shape$Circle = (center, radius) => new Circle(center, radius);
export const Shape$isCircle = (value) => value instanceof Circle;
export const Shape$Circle$center = (value) => value.center;
export const Shape$Circle$0 = (value) => value.center;
export const Shape$Circle$radius = (value) => value.radius;
export const Shape$Circle$1 = (value) => value.radius;

export class Arc extends $CustomType {
  constructor(center, radius, from, to) {
    super();
    this.center = center;
    this.radius = radius;
    this.from = from;
    this.to = to;
  }
}
export const Shape$Arc = (center, radius, from, to) =>
  new Arc(center, radius, from, to);
export const Shape$isArc = (value) => value instanceof Arc;
export const Shape$Arc$center = (value) => value.center;
export const Shape$Arc$0 = (value) => value.center;
export const Shape$Arc$radius = (value) => value.radius;
export const Shape$Arc$1 = (value) => value.radius;
export const Shape$Arc$from = (value) => value.from;
export const Shape$Arc$2 = (value) => value.from;
export const Shape$Arc$to = (value) => value.to;
export const Shape$Arc$3 = (value) => value.to;

export class Curve extends $CustomType {
  constructor(start, control, end) {
    super();
    this.start = start;
    this.control = control;
    this.end = end;
  }
}
export const Shape$Curve = (start, control, end) =>
  new Curve(start, control, end);
export const Shape$isCurve = (value) => value instanceof Curve;
export const Shape$Curve$start = (value) => value.start;
export const Shape$Curve$0 = (value) => value.start;
export const Shape$Curve$control = (value) => value.control;
export const Shape$Curve$1 = (value) => value.control;
export const Shape$Curve$end = (value) => value.end;
export const Shape$Curve$2 = (value) => value.end;

export class Polygon extends $CustomType {
  constructor(points) {
    super();
    this.points = points;
  }
}
export const Shape$Polygon = (points) => new Polygon(points);
export const Shape$isPolygon = (value) => value instanceof Polygon;
export const Shape$Polygon$points = (value) => value.points;
export const Shape$Polygon$0 = (value) => value.points;

export class Colored extends $CustomType {
  constructor(shape, color) {
    super();
    this.shape = shape;
    this.color = color;
  }
}
export const Shape$Colored = (shape, color) => new Colored(shape, color);
export const Shape$isColored = (value) => value instanceof Colored;
export const Shape$Colored$shape = (value) => value.shape;
export const Shape$Colored$0 = (value) => value.shape;
export const Shape$Colored$color = (value) => value.color;
export const Shape$Colored$1 = (value) => value.color;

export class Filled extends $CustomType {
  constructor(shape, color) {
    super();
    this.shape = shape;
    this.color = color;
  }
}
export const Shape$Filled = (shape, color) => new Filled(shape, color);
export const Shape$isFilled = (value) => value instanceof Filled;
export const Shape$Filled$shape = (value) => value.shape;
export const Shape$Filled$0 = (value) => value.shape;
export const Shape$Filled$color = (value) => value.color;
export const Shape$Filled$1 = (value) => value.color;

export class Dashed extends $CustomType {
  constructor(shape, dash) {
    super();
    this.shape = shape;
    this.dash = dash;
  }
}
export const Shape$Dashed = (shape, dash) => new Dashed(shape, dash);
export const Shape$isDashed = (value) => value instanceof Dashed;
export const Shape$Dashed$shape = (value) => value.shape;
export const Shape$Dashed$0 = (value) => value.shape;
export const Shape$Dashed$dash = (value) => value.dash;
export const Shape$Dashed$1 = (value) => value.dash;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
