/** Geometry of the two draggable project pictures. Both use a 592 x 205 viewBox. */

export const WALL_START = 70;
export const CURVE_START = 70;

/** Wall panels grouped by load (a is lightest, d heaviest). `push` runs from -100 to 100. */
export function wallPaths(push: number) {
  const p = push / 100;
  const shift = (y: number) => (p * 46 * (182 - y)) / 150;
  const paths = { a: "", b: "", c: "", d: "" };
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 11; col++) {
      const x = 131 + col * 30;
      const y = 32 + row * 30;
      const u = (col + 0.5) / 11;
      const v = (row + 0.5) / 5;
      const load = Math.abs(p) * Math.exp(-(((u - (p >= 0 ? v : 1 - v)) / 0.24) ** 2));
      const tone = load < 0.1 ? "a" : load < 0.25 ? "b" : load < 0.5 ? "c" : "d";
      paths[tone] += `M${(x + shift(y)).toFixed(1)} ${y}h29L${(x + 29 + shift(y + 29)).toFixed(1)} ${y + 29}h-29Z`;
    }
  }
  return { ...paths, top: `M${(121 + shift(27)).toFixed(1)} 26h349` };
}

const energy = (deg: number) => Math.cos((deg * Math.PI) / 180) + 0.5 * Math.sin((deg * Math.PI) / 180);

export const curvePoint = (deg: number) => ({
  x: ((deg * 592) / 360).toFixed(1),
  y: (101 - energy(deg) * 66).toFixed(1),
});

export const isLowest = (deg: number) => Math.abs(deg - 206.6) < 5;

export const curveLine =
  "M" +
  Array.from({ length: 91 }, (_, i) => curvePoint(i * 4))
    .map(({ x, y }) => `${x} ${y}`)
    .join("L");
