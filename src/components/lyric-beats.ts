export const DUP_WORDS = ["DUP", "DUP", "DA", "DA", "DUP", "DUP", "DA"];
export const DUP_BEATS = [0, 0.44, 0.87, 1.31, 1.74, 2.18, 2.62];
export const DUP_BACKGROUNDS = ["bg-baby", "bg-candy", "bg-lemon", "bg-mint", "bg-lilac", "bg-bubble-cyan", "bg-hotpink"];

export function lyricBeatAt(elapsed: number) {
  let index = 0;
  DUP_BEATS.forEach((beat, i) => { if (elapsed >= beat) index = i; });
  return index;
}

export function lyricBackgroundAt(index: number, start = 0) {
  return DUP_BACKGROUNDS[(index + start) % DUP_BACKGROUNDS.length];
}
