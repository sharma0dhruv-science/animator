// Trigonometry in degrees for math.gleam (gleam/float has no trig functions).
const RAD = Math.PI / 180;
export const sinDeg = (deg) => Math.sin(deg * RAD);
export const cosDeg = (deg) => Math.cos(deg * RAD);
