//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import { Library } from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, error, shape_slider, speed_percent, library, menu_version) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed_percent = speed_percent;
    this.library = library;
    this.menu_version = menu_version;
  }
}
export const Model$Model = (source, code_open, error, shape_slider, speed_percent, library, menu_version) =>
  new Model(source,
  code_open,
  error,
  shape_slider,
  speed_percent,
  library,
  menu_version);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed_percent = (value) => value.speed_percent;
export const Model$Model$4 = (value) => value.speed_percent;
export const Model$Model$library = (value) => value.library;
export const Model$Model$5 = (value) => value.library;
export const Model$Model$menu_version = (value) => value.menu_version;
export const Model$Model$6 = (value) => value.menu_version;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class Replay extends $CustomType {}
export const Msg$Replay$const = new Replay();
export const Msg$Replay = () => Msg$Replay$const;
export const Msg$isReplay = (value) => value instanceof Replay;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

export class OpenDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$OpenDrawing = ($0) => new OpenDrawing($0);
export const Msg$isOpenDrawing = (value) => value instanceof OpenDrawing;
export const Msg$OpenDrawing$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

/**
 * The colour every path is drawn in.
 * 
 * @ignore
 */
const path_color = "#e8d8b0";

/**
 * The code a new drawing starts with.
 * 
 * @ignore
 */
const new_drawing_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * The value of the menu option that creates a new drawing. No drawing can have
 * this name, since a blank name cancels creating one.
 * 
 * @ignore
 */
const new_drawing_option = "";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://sharma0dhruv-science.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "https://drive.google.com/file/d/15QtE7-i4bZ7dZ-6WBhqhZBNHm6A39Jl-/view";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  let library = $data.load();
  return [
    new Model("", true, "", 10, 100, library, 0),
    $effect.from(
      (dispatch) => { return dispatch(new OpenDrawing(library.current)); },
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

/**
 * Save the library to localStorage.
 * 
 * @ignore
 */
function save(library) {
  return $effect.from((_) => { return $data.save(library); });
}

/**
 * Replace the drawing on the canvas with paths. The clock keeps running across
 * edits (like the example app), so a finished drawing that is edited appears
 * complete instead of restarting on every keystroke.
 * 
 * @ignore
 */
function animate(paths) {
  return $effect.from(
    (_) => {
      let _pipe = paths;
      let _pipe$1 = $list.map(
        _pipe,
        (_capture) => { return $render.render_path(_capture, path_color); },
      );
      return $render.set_drawing(_pipe$1);
    },
  );
}

/**
 * Evaluate the model's code at its shape-slider value. Success clears the error
 * and animates the paths. Failure shows the error and, if clear_on_error,
 * empties the canvas; otherwise the last drawing that worked stays.
 * 
 * @ignore
 */
function redraw(model, clear_on_error) {
  let $ = run_source(model.shape_slider, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        "",
        model.shape_slider,
        model.speed_percent,
        model.library,
        model.menu_version,
      ),
      animate(paths),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed_percent,
        model.library,
        model.menu_version,
      ),
      (() => {
        if (clear_on_error) {
          return animate($List$Empty$const);
        } else {
          return $effect.none();
        }
      })(),
    ];
  }
}

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg[0];
      let _block;
      let _record = model.library;
      _block = new Library(
        $list.key_set(model.library.drawings, model.library.current, text),
        _record.current,
      );
      let library = _block;
      let $ = redraw(
        new Model(
          text,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed_percent,
          library,
          model.menu_version,
        ),
        false,
      );
      let model$1 = $[0];
      let draw = $[1];
      return [
        model$1,
        $effect.batch(
          listPrepend(save(library), listPrepend(draw, $List$Empty$const)),
        ),
      ];
    } else if (msg instanceof SetShape) {
      let value = msg[0];
      let $ = $int.parse(value);
      if ($ instanceof Ok) {
        let n = $[0];
        return redraw(
          new Model(
            model.source,
            model.code_open,
            model.error,
            n,
            model.speed_percent,
            model.library,
            model.menu_version,
          ),
          false,
        );
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetSpeed) {
      let value = msg[0];
      let $ = $int.parse(value);
      if ($ instanceof Ok) {
        let percent = $[0];
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            percent,
            model.library,
            model.menu_version,
          ),
          $effect.from(
            (_) => { return $render.set_speed($int.to_float(percent) / 100.0); },
          ),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof Replay) {
      return [model, $effect.from((_) => { return $render.reset_clock(); })];
    } else if (msg instanceof SelectDrawing) {
      let name = msg[0];
      let $ = name === new_drawing_option;
      if ($) {
        return [
          model,
          $effect.from(
            (dispatch) => {
              return dispatch(new CreateDrawing($data.prompt_drawing_name()));
            },
          ),
        ];
      } else {
        loop$model = model;
        loop$msg = new OpenDrawing(name);
      }
    } else if (msg instanceof CreateDrawing) {
      let name = msg[0];
      let $ = $string.trim(name);
      if ($ === "") {
        return [
          new Model(
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed_percent,
            model.library,
            model.menu_version + 1,
          ),
          $effect.none(),
        ];
      } else {
        let name$1 = $;
        let _block;
        let $1 = $list.key_find(model.library.drawings, name$1);
        if ($1 instanceof Ok) {
          _block = model.library.drawings;
        } else {
          _block = $list.append(
            model.library.drawings,
            listPrepend([name$1, new_drawing_code], $List$Empty$const),
          );
        }
        let drawings = _block;
        loop$model = new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed_percent,
          new Library(drawings, name$1),
          model.menu_version,
        );
        loop$msg = new OpenDrawing(name$1);
      }
    } else if (msg instanceof OpenDrawing) {
      let name = msg[0];
      let _block;
      let _pipe = $list.key_find(model.library.drawings, name);
      _block = $result.unwrap(_pipe, "");
      let source = _block;
      let _block$1;
      let _record = model.library;
      _block$1 = new Library(_record.drawings, name);
      let library = _block$1;
      let $ = redraw(
        new Model(
          source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed_percent,
          library,
          model.menu_version,
        ),
        true,
      );
      let model$1 = $[0];
      let draw = $[1];
      return [
        model$1,
        $effect.batch(
          listPrepend(
            $editor.mount(source, (var0) => { return new SetCode(var0); }),
            listPrepend(
              save(library),
              listPrepend(
                $effect.from((_) => { return $render.reset_clock(); }),
                listPrepend(draw, $List$Empty$const),
              ),
            ),
          ),
        ),
      ];
    } else {
      return [
        new Model(
          model.source,
          !model.code_open,
          model.error,
          model.shape_slider,
          model.speed_percent,
          model.library,
          model.menu_version,
        ),
        $effect.none(),
      ];
    }
  }
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.div(
      listPrepend($attr.class$("error"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      $element.element(
        "canvas",
        listPrepend(
          $attr.id("animation-canvas"),
          listPrepend($attr.class$("canvas"), $List$Empty$const),
        ),
        $List$Empty$const,
      ),
      listPrepend(view_error(model), $List$Empty$const),
    ),
  );
}

function view_slider(label, test_id, range, value, shown, on_input) {
  let min = range[0];
  let max = range[1];
  let step = range[2];
  return $html.label(
    listPrepend($attr.class$("control"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("control-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.attribute("min", $int.to_string(min)),
              listPrepend(
                $attr.attribute("max", $int.to_string(max)),
                listPrepend(
                  $attr.attribute("step", $int.to_string(step)),
                  listPrepend(
                    $attr.value($int.to_string(value)),
                    listPrepend(
                      $attr.attribute("data-test-id", test_id),
                      listPrepend($event.on_input(on_input), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("control-value"), $List$Empty$const),
            listPrepend($html.text(shown), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_drawing_menu(model) {
  let options = $list.map(
    model.library.drawings,
    (drawing) => {
      let name = drawing[0];
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend(
            $attr.selected(name === model.library.current),
            $List$Empty$const,
          ),
        ),
        name,
      );
    },
  );
  let new_option = $html.option(
    listPrepend($attr.value(new_drawing_option), $List$Empty$const),
    "+ New drawing…",
  );
  return $keyed.div(
    listPrepend($attr.class$("control"), $List$Empty$const),
    listPrepend(
      [
        $int.to_string(model.menu_version),
        $html.select(
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $attr.attribute("title", "Drawing"),
              listPrepend(
                $event.on_change((var0) => { return new SelectDrawing(var0); }),
                $List$Empty$const,
              ),
            ),
          ),
          $list.append(options, listPrepend(new_option, $List$Empty$const)),
        ),
      ],
      $List$Empty$const,
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_controls(model) {
  let speed_label = $float.to_string($int.to_float(model.speed_percent) / 100.0) + "×";
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_drawing_menu(model),
        listPrepend(
          view_slider(
            "shape",
            "shape-slider",
            [0, 100, 1],
            model.shape_slider,
            $int.to_string(model.shape_slider),
            (var0) => { return new SetShape(var0); },
          ),
          listPrepend(
            view_slider(
              "speed",
              "speed-slider",
              [-300, 300, 25],
              model.speed_percent,
              speed_label,
              (var0) => { return new SetSpeed(var0); },
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute("title", "Replay from the start"),
                    listPrepend(
                      $event.on_click(Msg$Replay$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("↺"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("right-col"), $List$Empty$const),
          listPrepend(
            view_controls(model),
            listPrepend(view_anim(model), $List$Empty$const),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      405,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 13216,
        end: 13265,
        pattern_start: 13227,
        pattern_end: 13232
      }
    )
  }
  return undefined;
}
