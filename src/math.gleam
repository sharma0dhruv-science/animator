//// Extension: sine and cosine of an angle in degrees, for curved shapes and the
//// sin, cos, and polar built-ins.

@external(javascript, "./math_ffi.mjs", "sinDeg")
pub fn sin_deg(degrees: Float) -> Float

@external(javascript, "./math_ffi.mjs", "cosDeg")
pub fn cos_deg(degrees: Float) -> Float
