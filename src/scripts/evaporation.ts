// Schematic drawing of an evaporating black hole and of the entropy of its
// radiation. The same function renders the static figure at build time and
// redraws it in the browser when the slider moves.
//
// Model: horizon radius r ~ (1 - t)^(1/3), black hole entropy ~ (1 - t)^(2/3).
// Emission is treated as reversible, so the two entropies cross when
// (1 - t)^(2/3) = 1/2, i.e. at the Page time below.
export const PAGE_TIME = 1 - Math.pow(0.5, 1.5);

const CX = 215;
const CY = 215;
const R0 = 104;
const N = 46;
const bh = (t: number) => Math.pow(Math.max(0, 1 - t), 2 / 3);
const hawking = (t: number) => 1 - bh(t);
const page = (t: number) => Math.min(hawking(t), bh(t));
const radius = (t: number) => R0 * Math.cbrt(Math.max(0, 1 - t));
const f = (n: number) => n.toFixed(1);

const X0 = 10;
const X1 = 370;
const Y0 = 345;
const H = 250;
const px = (t: number) => X0 + (X1 - X0) * t;
const py = (s: number) => Y0 - H * s;
const curve = (fn: (t: number) => number, to = 1) => {
  let d = '';
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const t = (to * i) / steps;
    d += `${i ? 'L' : 'M'}${f(px(t))} ${f(py(fn(t)))}`;
  }
  return d;
};

/** The black hole and its radiation. viewBox 0 0 430 430. */
export function drawHole(t: number): string {
  const r = radius(t);
  const late = t > PAGE_TIME;
  let quanta = '';
  for (let i = 0; i < N; i++) {
    const born = (i + 0.5) / N;
    if (born > t) continue;
    const a = i * 2.39996;
    const d = Math.min(radius(born) + 8 + (t - born) * 175, 198);
    const x = CX + d * Math.cos(a);
    const y = CY + d * Math.sin(a);
    quanta += `<circle cx="${f(x)}" cy="${f(y)}" r="3.4" class="q"/>`;
    // A few of the links between radiation and interior.
    if (i % 4 === 0 && r > 14) {
      quanta += `<path d="M${f(x)} ${f(y)}L${f(CX + r * 0.55 * Math.cos(a))} ${f(CY + r * 0.55 * Math.sin(a))}" class="link"/>`;
    }
  }
  const island = late && r > 3 ? `<circle cx="${CX}" cy="${CY}" r="${f(r * 0.8)}" class="island"/>` : '';
  const hole = r > 1 ? `<circle cx="${CX}" cy="${CY}" r="${f(r)}" class="hole"/>` : '';
  const label =
    island && r > 34 ? `<text x="${CX}" y="${CY + 6}" text-anchor="middle" class="t-island">island</text>` : '';
  return `${hole}${island}${quanta}${label}`;
}

/** The entropy curves. viewBox 0 0 400 430. */
export function drawCurve(t: number): string {
  return `<path d="M${X0} ${Y0 - H - 18}V${Y0}H${X1 + 14}" class="axis"/>
<text x="${X0}" y="${Y0 - H - 32}" class="t">entropy of the radiation</text>
<text x="${X1 + 14}" y="${Y0 + 30}" text-anchor="end" class="t">time</text>
<path d="M${f(px(PAGE_TIME))} ${Y0}V${f(py(0.5))}" class="tick"/>
<text x="${f(px(PAGE_TIME))}" y="${Y0 + 30}" text-anchor="middle" class="t">Page time</text>
<path d="${curve(hawking)}" class="c-hawking"/>
<path d="${curve(page)}" class="c-page"/>
<path d="${curve(page, Math.max(t, 0.001))}" class="c-done"/>
<text x="${X1 - 62}" y="${f(py(0.9))}" text-anchor="end" class="t">Hawking, 1970s</text>
<text x="${f(px(PAGE_TIME) + 12)}" y="${f(py(0.07))}" class="t t-hi">Page curve</text>
<circle cx="${f(px(t))}" cy="${f(py(page(t)))}" r="7" class="now"/>`;
}

export function caption(t: number): string {
  if (t < 0.04) return 'The black hole has just formed. Nothing has been emitted yet.';
  if (t < PAGE_TIME - 0.03)
    return 'The black hole emits radiation and shrinks. Each emitted particle is entangled with the interior, so the entropy of the radiation grows.';
  if (t <= PAGE_TIME + 0.03)
    return 'Page time. From here on Hawking’s calculation and quantum theory disagree.';
  if (t < 0.985)
    return 'The entropy goes down again. A region of the interior, the island, now counts as part of the radiation.';
  return 'The black hole is gone. If the entropy is back to zero, nothing has been lost.';
}
