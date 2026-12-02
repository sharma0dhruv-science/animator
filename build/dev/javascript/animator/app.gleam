//// Animator -- an application for program-generated drawings.

import builtins
import data.{type Library, Library}
import drawing
import editor
import errors
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/element/keyed
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://sharma0dhruv-science.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url =
  "https://drive.google.com/file/d/15QtE7-i4bZ7dZ-6WBhqhZBNHm6A39Jl-/view"

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

/// The colour every path is drawn in.
const path_color = "#e8d8b0"

/// The code a new drawing starts with.
const new_drawing_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

/// The value of the menu option that creates a new drawing. No drawing can have
/// this name, since a blank name cancels creating one.
const new_drawing_option = ""

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // The message from the latest code that failed to parse or evaluate, or ""
    // if the latest code ran.
    error: String,
    // The value passed to draw, from 0 to 100.
    shape_slider: Int,
    // The animation speed as a percentage of normal: 100 is normal, 0 pauses,
    // and a negative speed plays backward.
    speed_percent: Int,
    // Every saved drawing, and which one is open. Saved to localStorage.
    library: Library,
    // Changed to rebuild the drawing menu after creating a drawing is
    // cancelled, so it shows the open drawing again rather than "New drawing".
    menu_version: Int,
  )
}

pub type Msg {
  // The editor's code changed.
  SetCode(String)

  // Control panel
  SetShape(String)
  SetSpeed(String)
  Replay

  // Drawing library
  SelectDrawing(String)
  CreateDrawing(String)
  OpenDrawing(String)

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let library = data.load()
  #(
    Model(
      source: "",
      code_open: True,
      error: "",
      shape_slider: 10,
      speed_percent: 100,
      library: library,
      menu_version: 0,
    ),
    // Open the drawing that was open last time (or the first example), which
    // also puts its code in the editor.
    effect.from(fn(dispatch) { dispatch(OpenDrawing(library.current)) }),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, save the code to the open drawing,
    // then evaluate it. An error leaves the last drawing that worked on screen.
    SetCode(text) -> {
      let library =
        Library(
          ..model.library,
          drawings: list.key_set(
            model.library.drawings,
            model.library.current,
            text,
          ),
        )
      let #(model, draw) =
        redraw(Model(..model, source: text, library: library), False)
      #(model, effect.batch([save(library), draw]))
    }

    SetShape(value) ->
      case int.parse(value) {
        Ok(n) -> redraw(Model(..model, shape_slider: n), False)
        Error(Nil) -> #(model, effect.none())
      }

    SetSpeed(value) ->
      case int.parse(value) {
        Ok(percent) -> #(
          Model(..model, speed_percent: percent),
          effect.from(fn(_) { render.set_speed(int.to_float(percent) /. 100.0) }),
        )
        Error(Nil) -> #(model, effect.none())
      }

    Replay -> #(model, effect.from(fn(_) { render.reset_clock() }))

    // The menu's "New drawing" option asks for a name; any other option is
    // the name of a drawing to open.
    SelectDrawing(name) ->
      case name == new_drawing_option {
        True -> #(
          model,
          effect.from(fn(dispatch) {
            dispatch(CreateDrawing(data.prompt_drawing_name()))
          }),
        )
        False -> update(model, OpenDrawing(name))
      }

    CreateDrawing(name) ->
      case string.trim(name) {
        // Cancelled: rebuild the menu so it shows the open drawing again.
        "" -> #(
          Model(..model, menu_version: model.menu_version + 1),
          effect.none(),
        )
        name -> {
          // A name that's already taken just opens that drawing.
          let drawings = case list.key_find(model.library.drawings, name) {
            Ok(_) -> model.library.drawings
            Error(Nil) ->
              list.append(model.library.drawings, [#(name, new_drawing_code)])
          }
          update(
            Model(..model, library: Library(drawings, name)),
            OpenDrawing(name),
          )
        }
      }

    // Show a drawing's code in the editor and animate it from the start. A
    // drawing whose code doesn't work shows its error and draws nothing.
    OpenDrawing(name) -> {
      let source =
        list.key_find(model.library.drawings, name) |> result.unwrap("")
      let library = Library(..model.library, current: name)
      let #(model, draw) =
        redraw(Model(..model, source: source, library: library), True)
      #(
        model,
        effect.batch([
          editor.mount(source, SetCode),
          save(library),
          effect.from(fn(_) { render.reset_clock() }),
          draw,
        ]),
      )
    }
  }
}

/// Evaluate the model's code at its shape-slider value. Success clears the error
/// and animates the paths. Failure shows the error and, if clear_on_error,
/// empties the canvas; otherwise the last drawing that worked stays.
fn redraw(model: Model, clear_on_error: Bool) -> #(Model, Effect(Msg)) {
  case run_source(model.shape_slider, model.source) {
    Ok(paths) -> #(Model(..model, error: ""), animate(paths))
    Error(msg) -> #(Model(..model, error: msg), case clear_on_error {
      True -> animate([])
      False -> effect.none()
    })
  }
}

/// Replace the drawing on the canvas with paths. The clock keeps running across
/// edits (like the example app), so a finished drawing that is edited appears
/// complete instead of restarting on every keystroke.
fn animate(paths: List(Path)) -> Effect(Msg) {
  effect.from(fn(_dispatch) {
    paths
    |> list.map(render.render_path(_, path_color))
    |> render.set_drawing
  })
}

/// Save the library to localStorage.
fn save(library: Library) -> Effect(Msg) {
  effect.from(fn(_dispatch) { data.save(library) })
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left, and on the right the
// control panel above the animation. The code column can be hidden to expand
// the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    html.div([attr.class("right-col")], [
      view_controls(model),
      view_anim(model),
    ]),
  ])
}

// The control panel: the drawing menu, the shape and speed sliders, and a
// button that replays the animation from the start.
fn view_controls(model: Model) -> Element(Msg) {
  let speed_label =
    float.to_string(int.to_float(model.speed_percent) /. 100.0) <> "×"
  html.div([attr.class("controls")], [
    view_reveal_code(model),
    view_drawing_menu(model),
    view_slider(
      "shape",
      "shape-slider",
      #(0, 100, 1),
      model.shape_slider,
      int.to_string(model.shape_slider),
      SetShape,
    ),
    view_slider(
      "speed",
      "speed-slider",
      #(-300, 300, 25),
      model.speed_percent,
      speed_label,
      SetSpeed,
    ),
    html.button(
      [
        attr.class("icon-btn"),
        attr.attribute("title", "Replay from the start"),
        event.on_click(Replay),
      ],
      [html.text("↺")],
    ),
  ])
}

// A labelled range slider. range is #(min, max, step); shown is the text
// displayed beside it.
fn view_slider(
  label: String,
  test_id: String,
  range: #(Int, Int, Int),
  value: Int,
  shown: String,
  on_input: fn(String) -> Msg,
) -> Element(Msg) {
  let #(min, max, step) = range
  html.label([attr.class("control")], [
    html.span([attr.class("control-label")], [html.text(label)]),
    html.input([
      attr.type_("range"),
      attr.attribute("min", int.to_string(min)),
      attr.attribute("max", int.to_string(max)),
      attr.attribute("step", int.to_string(step)),
      attr.value(int.to_string(value)),
      attr.attribute("data-test-id", test_id),
      event.on_input(on_input),
    ]),
    html.span([attr.class("control-value")], [html.text(shown)]),
  ])
}

// The drop-down of saved drawings, with the open one selected, and a last
// option that creates a new drawing. It is keyed by menu_version so that
// changing the version replaces the <select>, resetting what it shows.
fn view_drawing_menu(model: Model) -> Element(Msg) {
  let options =
    list.map(model.library.drawings, fn(drawing) {
      let #(name, _) = drawing
      html.option(
        [attr.value(name), attr.selected(name == model.library.current)],
        name,
      )
    })
  let new_option =
    html.option([attr.value(new_drawing_option)], "+ New drawing…")
  keyed.div([attr.class("control")], [
    #(
      int.to_string(model.menu_version),
      html.select(
        [
          attr.attribute("data-test-id", "drawing-select"),
          attr.attribute("title", "Drawing"),
          event.on_change(SelectDrawing),
        ],
        list.append(options, [new_option]),
      ),
    ),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    // canvas.mjs finds this element by its id and draws into it; the canvas
    // class keeps it square.
    element.element(
      "canvas",
      [attr.id("animation-canvas"), attr.class("canvas")],
      [],
    ),
    view_error(model),
  ])
}

// The latest error, overlaid on the bottom of the right pane. Nothing is
// rendered while the code runs.
fn view_error(model: Model) -> Element(Msg) {
  case model.error {
    "" -> element.none()
    msg -> html.div([attr.class("error")], [html.text(msg)])
  }
}

// The button that brings the code column back, at the start of the control
// panel. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
