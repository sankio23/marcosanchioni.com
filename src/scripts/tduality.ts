// Closed string on a circle of radius R, in units of the string length.
// Moving around the circle costs n / R, being wrapped around it costs w * R.
// Vibrations and states with both n and w are left out. v in [0, 1].
const f = (n: number) => n.toFixed(1);
export const radiusOf = (v: number) => Math.pow(2.4, 2 * v - 1);
const TOP = 3.4;

function panel(R: number, name: string): string {
  const y = (e: number) => 322 - 74 * e;
  let rungs = '';
  for (let n = 1; n / R <= TOP; n++) rungs += `<path d="M232 ${f(y(n / R))}H372" class="move"/>`;
  for (let w = 1; w * R <= TOP; w++) rungs += `<path d="M232 ${f(y(w * R))}H372" class="wrap-l"/>`;
  return `<text x="0" y="18" class="t t-hi">A circle of radius ${name}</text>
<circle cx="100" cy="190" r="${f(40 * R)}" class="s"/><circle cx="100" cy="190" r="2.5" class="dotc"/>
<path d="M216 322V48M210 58L216 46L222 58" class="axis"/><text x="232" y="46" class="t">energy</text>${rungs}`;
}

/** viewBox 0 0 400 340. */
export const drawR = (v: number) => panel(radiusOf(v), 'R');
/** viewBox 0 0 400 340. */
export const drawDual = (v: number) => panel(1 / radiusOf(v), '1/R');

export function captionT(v: number): string {
  const R = radiusOf(v);
  if (Math.abs(R - 1) < 0.03)
    return 'The two circles are equally large: their radius is the string length. Moving and wrapping cost the same.';
  const [a, b] = R > 1 ? ['large', 'small'] : ['small', 'large'];
  const [x, y] = R > 1 ? ['Moving around it costs little and wrapping costs a lot', 'the opposite is true'] : ['Moving around it costs a lot and wrapping costs little', 'the opposite is true'];
  return `The first circle is ${a}. ${x}. On the second, ${b} circle ${y}. The energies on the two ladders are the same.`;
}
