//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import examples
import gleam/dynamic/decode
import gleam/json
import gleam/list
import gleam/result

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

// ── The library ───────────────────────────────────────────────────────────────

/// Every saved drawing as a #(name, source) pair, in menu order, and the name of
/// the drawing that is open.
pub type Library {
  Library(drawings: List(#(String, String)), current: String)
}

/// The one localStorage key that holds the whole library, as JSON.
const storage_key = "animator-library"

/// The library saved in localStorage, or the examples if nothing usable is saved.
/// Its current drawing is always one of its drawings.
pub fn load() -> Library {
  let saved =
    storage_get(storage_key)
    |> result.try(fn(text) {
      json.parse(text, library_decoder()) |> result.replace_error(Nil)
    })
  case saved {
    Ok(Library([first, ..] as drawings, current)) -> {
      // Extension: a library saved before an example existed gains it, so
      // every browser gets the extension's example drawings.
      let drawings = add_missing_examples(drawings)
      case list.key_find(drawings, current) {
        Ok(_) -> Library(drawings, current)
        Error(Nil) -> Library(drawings, first.0)
      }
    }
    _ -> examples_library()
  }
}

// The drawings followed by every example whose name isn't already taken.
fn add_missing_examples(
  drawings: List(#(String, String)),
) -> List(#(String, String)) {
  let missing =
    list.filter(examples.all, fn(example) {
      list.key_find(drawings, example.0) == Error(Nil)
    })
  list.append(drawings, missing)
}

/// Save the whole library to localStorage, replacing what was there.
pub fn save(library: Library) -> Nil {
  storage_set(storage_key, json.to_string(encode(library)))
}

/// The library a browser with nothing saved starts with: the examples, with the
/// first one open.
fn examples_library() -> Library {
  case examples.all {
    [#(name, _), ..] -> Library(examples.all, name)
    [] -> Library([], "")
  }
}

// The library as JSON:
// {"current": "fan", "drawings": [{"name": "fan", "source": "fn draw..."}, ...]}
fn encode(library: Library) -> json.Json {
  json.object([
    #("current", json.string(library.current)),
    #(
      "drawings",
      json.array(library.drawings, fn(drawing) {
        json.object([
          #("name", json.string(drawing.0)),
          #("source", json.string(drawing.1)),
        ])
      }),
    ),
  ])
}

fn library_decoder() -> decode.Decoder(Library) {
  use current <- decode.field("current", decode.string)
  use drawings <- decode.field("drawings", decode.list(drawing_decoder()))
  decode.success(Library(drawings, current))
}

fn drawing_decoder() -> decode.Decoder(#(String, String)) {
  use name <- decode.field("name", decode.string)
  use source <- decode.field("source", decode.string)
  decode.success(#(name, source))
}