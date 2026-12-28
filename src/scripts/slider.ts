/** Connects a range input to one or more drawing functions and a caption. */
export function wireSlider(
  id: string,
  draws: Record<string, (v: number) => string>,
  caption: (v: number) => string,
) {
  const fig = document.getElementById(id);
  const input = fig?.querySelector<HTMLInputElement>('input[type=range]');
  const cap = fig?.querySelector('figcaption');
  if (!fig || !input || !cap) return;
  fig.querySelector<HTMLElement>('.control')!.hidden = false;
  input.addEventListener('input', () => {
    const v = Number(input.value) / 100;
    for (const [name, draw] of Object.entries(draws)) fig.querySelector(`[data-${name}]`)!.innerHTML = draw(v);
    const c = caption(v);
    if (cap.textContent !== c) cap.textContent = c;
  });
}
