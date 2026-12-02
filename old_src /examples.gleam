//// The drawings that a browser with no saved library starts with: each one's
//// name and source.

pub const all = [
  #(
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
",
  ),
  #(
    "square_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
",
  ),
  #(
    "string_art",
    "fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
",
  ),
  #(
    "tree",
    "fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
",
  ),
  // ── Extension examples: curves, colors, fills, and dashes ──
  #(
    "flower",
    "fn draw(shape_slider: Int) -> List(Path) {
  let petals = 5 + shape_slider / 10
  let center = Point(0, -80)
  list.flatten([
    [Path(Colored(Curve(Point(0, 450), Point(120, 200), center), Rgb(90, 170, 90)), 0, 15, 10)],
    [Path(Filled(Curve(Point(40, 280), Point(200, 180), Point(220, 300)), Rgb(70, 150, 80)), 10, 18, 3)],
    [Path(Filled(Curve(Point(20, 340), Point(-160, 260), Point(-180, 360)), Rgb(70, 150, 80)), 12, 20, 3)],
    petal_ring(0, petals, center),
    [Path(Colored(Filled(Circle(center, 60), Rgb(250, 200, 60)), Rgb(160, 90, 20)), 18 + petals * 3, 24 + petals * 3, 5)],
  ])
}

fn petal_ring(i: Int, n: Int, center: Point) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let angle = i * 360 / n
      let petal = Filled(Circle(polar(center, 125, angle), 300 / n + 30), Hsl(angle, 80, 68))
      [Path(petal, 18 + i * 3, 24 + i * 3, 3), ..petal_ring(i + 1, n, center)]
    }
  }
}
",
  ),
  #(
    "rainbow_spiral",
    "fn draw(shape_slider: Int) -> List(Path) {
  let steps = 60 + shape_slider * 3 / 2
  list.flatten([
    spiral(0, steps),
    rings(1, 4),
    [Path(Filled(Polygon(star(Point(0, 0), 60, 0)), Rgb(255, 230, 120)), 0, 10, 2)],
  ])
}

fn spiral(i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let a = polar(Point(0, 0), 70 + i * 3 / 2, i * 12)
      let b = polar(Point(0, 0), 70 + { i + 1 } * 3 / 2, i * 12 + 12)
      [Path(Colored(Line(a, b), Hsl(i * 6, 90, 60)), 10 + i, 11 + i, 7), ..spiral(i + 1, n)]
    }
  }
}

fn rings(i: Int, n: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> [
      Path(Colored(Dashed(Circle(Point(0, 0), 380 + i * 25), 10 + i * 6), Hsl(i * 90, 70, 70)), i * 8, i * 8 + 20, 2),
      ..rings(i + 1, n)
    ]
  }
}

fn star(c: Point, r: Int, i: Int) -> List(Point) {
  case i == 10 {
    True -> []
    False -> {
      let radius = case i % 2 == 0 {
        True -> r
        False -> r / 2
      }
      [polar(c, radius, i * 36 - 90), ..star(c, r, i + 1)]
    }
  }
}
",
  ),
  #(
    "night_sky",
    "fn draw(shape_slider: Int) -> List(Path) {
  let stars = 10 + shape_slider / 2
  list.flatten([
    [Path(Filled(Polygon([Point(-500, -500), Point(500, -500), Point(500, 500), Point(-500, 500)]), Rgb(14, 18, 48)), 0, 0, 1)],
    [Path(Filled(Circle(Point(250, -280), 90), Rgb(245, 240, 210)), 0, 15, 2)],
    [Path(Filled(Circle(Point(290, -310), 80), Rgb(14, 18, 48)), 15, 20, 1)],
    sky(0, stars),
    [Path(Colored(Dashed(Polygon([Point(-380, -300), Point(-260, -360), Point(-150, -280), Point(-200, -160)]), 14), Rgb(150, 170, 255)), 30, 45, 2)],
    [Path(Filled(Curve(Point(-500, 350), Point(-150, 100), Point(200, 500)), Rgb(20, 60, 40)), 40, 55, 2)],
    [Path(Filled(Curve(Point(-100, 500), Point(250, 150), Point(500, 380)), Rgb(30, 80, 50)), 45, 60, 2)],
  ])
}

fn sky(i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let c = Point(random(-480, 480), random(-480, 150))
      let size = random(6, 18)
      let t = 5 + i
      [Path(Filled(Polygon(star(c, size, 0)), Hsl(random(40, 60), 90, random(70, 95))), t, t + 4, 1), ..sky(i + 1, n)]
    }
  }
}

fn star(c: Point, r: Int, i: Int) -> List(Point) {
  case i == 10 {
    True -> []
    False -> {
      let radius = case i % 2 == 0 {
        True -> r
        False -> r * 2 / 5
      }
      [polar(c, radius, i * 36 - 90), ..star(c, r, i + 1)]
    }
  }
}
",
  ),
]
