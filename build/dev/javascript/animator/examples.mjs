//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "flower",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let petals = 5 + shape_slider / 10\n  let center = Point(0, -80)\n  list.flatten([\n    [Path(Colored(Curve(Point(0, 450), Point(120, 200), center), Rgb(90, 170, 90)), 0, 15, 10)],\n    [Path(Filled(Curve(Point(40, 280), Point(200, 180), Point(220, 300)), Rgb(70, 150, 80)), 10, 18, 3)],\n    [Path(Filled(Curve(Point(20, 340), Point(-160, 260), Point(-180, 360)), Rgb(70, 150, 80)), 12, 20, 3)],\n    petal_ring(0, petals, center),\n    [Path(Colored(Filled(Circle(center, 60), Rgb(250, 200, 60)), Rgb(160, 90, 20)), 18 + petals * 3, 24 + petals * 3, 5)],\n  ])\n}\n\nfn petal_ring(i: Int, n: Int, center: Point) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let angle = i * 360 / n\n      let petal = Filled(Circle(polar(center, 125, angle), 300 / n + 30), Hsl(angle, 80, 68))\n      [Path(petal, 18 + i * 3, 24 + i * 3, 3), ..petal_ring(i + 1, n, center)]\n    }\n  }\n}\n",
          ],
          listPrepend(
            [
              "rainbow_spiral",
              "fn draw(shape_slider: Int) -> List(Path) {\n  let steps = 60 + shape_slider * 3 / 2\n  list.flatten([\n    spiral(0, steps),\n    rings(1, 4),\n    [Path(Filled(Polygon(star(Point(0, 0), 60, 0)), Rgb(255, 230, 120)), 0, 10, 2)],\n  ])\n}\n\nfn spiral(i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let a = polar(Point(0, 0), 70 + i * 3 / 2, i * 12)\n      let b = polar(Point(0, 0), 70 + { i + 1 } * 3 / 2, i * 12 + 12)\n      [Path(Colored(Line(a, b), Hsl(i * 6, 90, 60)), 10 + i, 11 + i, 7), ..spiral(i + 1, n)]\n    }\n  }\n}\n\nfn rings(i: Int, n: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> [\n      Path(Colored(Dashed(Circle(Point(0, 0), 380 + i * 25), 10 + i * 6), Hsl(i * 90, 70, 70)), i * 8, i * 8 + 20, 2),\n      ..rings(i + 1, n)\n    ]\n  }\n}\n\nfn star(c: Point, r: Int, i: Int) -> List(Point) {\n  case i == 10 {\n    True -> []\n    False -> {\n      let radius = case i % 2 == 0 {\n        True -> r\n        False -> r / 2\n      }\n      [polar(c, radius, i * 36 - 90), ..star(c, r, i + 1)]\n    }\n  }\n}\n",
            ],
            listPrepend(
              [
                "night_sky",
                "fn draw(shape_slider: Int) -> List(Path) {\n  let stars = 10 + shape_slider / 2\n  list.flatten([\n    [Path(Filled(Polygon([Point(-500, -500), Point(500, -500), Point(500, 500), Point(-500, 500)]), Rgb(14, 18, 48)), 0, 0, 1)],\n    [Path(Filled(Circle(Point(250, -280), 90), Rgb(245, 240, 210)), 0, 15, 2)],\n    [Path(Filled(Circle(Point(290, -310), 80), Rgb(14, 18, 48)), 15, 20, 1)],\n    sky(0, stars),\n    [Path(Colored(Dashed(Polygon([Point(-380, -300), Point(-260, -360), Point(-150, -280), Point(-200, -160)]), 14), Rgb(150, 170, 255)), 30, 45, 2)],\n    [Path(Filled(Curve(Point(-500, 350), Point(-150, 100), Point(200, 500)), Rgb(20, 60, 40)), 40, 55, 2)],\n    [Path(Filled(Curve(Point(-100, 500), Point(250, 150), Point(500, 380)), Rgb(30, 80, 50)), 45, 60, 2)],\n  ])\n}\n\nfn sky(i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let c = Point(random(-480, 480), random(-480, 150))\n      let size = random(6, 18)\n      let t = 5 + i\n      [Path(Filled(Polygon(star(c, size, 0)), Hsl(random(40, 60), 90, random(70, 95))), t, t + 4, 1), ..sky(i + 1, n)]\n    }\n  }\n}\n\nfn star(c: Point, r: Int, i: Int) -> List(Point) {\n  case i == 10 {\n    True -> []\n    False -> {\n      let radius = case i % 2 == 0 {\n        True -> r\n        False -> r * 2 / 5\n      }\n      [polar(c, radius, i * 36 - 90), ..star(c, r, i + 1)]\n    }\n  }\n}\n",
              ],
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  ),
);
