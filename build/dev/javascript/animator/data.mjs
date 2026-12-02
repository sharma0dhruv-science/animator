//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  isEqual,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

/**
 * The one localStorage key that holds the whole library, as JSON.
 * 
 * @ignore
 */
const storage_key = "animator-library";

/**
 * The library a browser with nothing saved starts with: the examples, with the
 * first one open.
 * 
 * @ignore
 */
function examples_library() {
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    return new Library($List$Empty$const, "");
  } else {
    let name = $.head[0];
    return new Library($examples.all, name);
  }
}

function add_missing_examples(drawings) {
  let missing = $list.filter(
    $examples.all,
    (example) => {
      return isEqual($list.key_find(drawings, example[0]), new Error(undefined));
    },
  );
  return $list.append(drawings, missing);
}

function drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
}

function library_decoder() {
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder()),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
}

/**
 * The library saved in localStorage, or the examples if nothing usable is saved.
 * Its current drawing is always one of its drawings.
 */
export function load() {
  let _block;
  let _pipe = storage_get(storage_key);
  _block = $result.try$(
    _pipe,
    (text) => {
      let _pipe$1 = $json.parse(text, library_decoder());
      return $result.replace_error(_pipe$1, undefined);
    },
  );
  let saved = _block;
  if (saved instanceof Ok) {
    let $ = saved[0].drawings;
    if ($ instanceof $Empty) {
      return examples_library();
    } else {
      let drawings = $;
      let current = saved[0].current;
      let first = $.head;
      let drawings$1 = add_missing_examples(drawings);
      let $1 = $list.key_find(drawings$1, current);
      if ($1 instanceof Ok) {
        return new Library(drawings$1, current);
      } else {
        return new Library(drawings$1, first[0]);
      }
    }
  } else {
    return examples_library();
  }
}

function encode(library) {
  return $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (drawing) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(drawing[0])],
                  listPrepend(
                    ["source", $json.string(drawing[1])],
                    $List$Empty$const,
                  ),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
}

/**
 * Save the whole library to localStorage, replacing what was there.
 */
export function save(library) {
  return storage_set(storage_key, $json.to_string(encode(library)));
}
