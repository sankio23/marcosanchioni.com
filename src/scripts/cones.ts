// Light cones as the speed of light goes from zero to infinity. v in [0, 1]:
// 0 is c = 0 (Carroll), 0.5 is relativity, 1 is infinite c (Newton).
// The half-opening of the cone, measured from the vertical, is v * 90 degrees.
const f = (n: number) => n.toFixed(1);

function cone(x: number, y: number, r: number, v: number, cls = ''): string {
  const a = (v * Math.PI) / 2;
  const sx = r * Math.sin(a);
  const sy = r * Math.cos(a);
  const sector = (s: number) =>
    `<path d="M${f(x)} ${f(y)}L${f(x - sx)} ${f(y - s * sy)}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${f(x + sx)} ${f(y - s * sy)}Z" class="cone ${s > 0 ? 'cone-f' : 'cone-p'}"/>`;
  return (
    sector(1) +
    sector(-1) +
    `<path d="M${f(x - sx)} ${f(y - sy)}L${f(x + sx)} ${f(y + sy)}M${f(x + sx)} ${f(y - sy)}L${f(x - sx)} ${f(y + sy)}" class="cone-l ${cls}"/>`
  );
}

/** One event. viewBox 0 0 400 340. */
export function drawCone(v: number): string {
  const labels =
    v > 0.2
      ? `<text x="200" y="88" text-anchor="middle" class="t t-hi">future</text><text x="200" y="262" text-anchor="middle" class="t">past</text>`
      : `<text x="222" y="88" class="t t-hi">future</text><text x="222" y="262" class="t">past</text>`;
  return `${cone(200, 170, 140, v)}<circle cx="200" cy="170" r="6" class="now"/>${labels}
<path d="M14 330V30M8 40L14 28L20 40" class="axis"/><text x="26" y="42" class="t">time</text>`;
}

/** Many events. viewBox 0 0 400 340. */
export function drawField(v: number): string {
  const r = 38;
  let out = '';
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) out += cone(48 + i * 2 * r, 56 + j * 2 * r, r, v, 'thin');
  return out;
}

export function captionCones(v: number): string {
  if (v < 0.03)
    return 'The speed of light is zero. The cones have closed: nothing can pass from one place to another, and each point of space has its own history. This is Carrollian spacetime.';
  if (v < 0.42) return 'A smaller speed of light. The cones close, and each event can influence less and less of what surrounds it.';
  if (v <= 0.58) return 'Relativity. Light travels at a finite speed, and each event has its own cone of what it can influence.';
  if (v < 0.97) return 'A larger speed of light. The cones open, and an influence can travel further in the same time.';
  return 'The speed of light is infinite. The cones have opened into flat slices: all the events on a slice happen at the same time, for everyone. This is Newtonian spacetime.';
}
