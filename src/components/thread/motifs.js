/**
 * The thread's drawings — each one continuous line, as if a single thread were laid on the page.
 * Drawn in a 100 × 100 box; every motif starts at the top edge (50, 0) and leaves from the bottom
 * edge (50, 100), so the thread can run in from above, draw it, and carry on down the page.
 */
export const MOTIFS = {
  // a brain, side view: the outline, the folds, then down the stem
  brain:
    'M50 0 C50 5 49 9 46 12 C38 6 25 8 21 18 C11 18 4 27 7 38 C0 45 2 58 12 61 C12 71 23 77 33 72 C39 79 51 79 56 73 C62 78 74 77 78 70 C89 72 98 62 95 51 C101 42 97 29 87 27 C86 16 75 9 65 13 C60 7 51 7 46 12 C42 22 52 28 47 36 C42 44 54 50 49 60 C46 66 52 70 56 73 M27 28 C34 33 32 41 23 45 M73 25 C66 31 70 40 79 42 M63 52 C69 57 77 54 82 60 M28 55 C35 51 40 57 37 64 M56 73 C56 82 53 91 50 100',
  // an open book: spine, two pages, a few lines of text
  book:
    'M50 0 C50 10 50 18 50 24 C38 15 22 14 6 20 L6 80 C22 74 38 75 50 84 C62 75 78 74 94 80 L94 20 C78 14 62 15 50 24 L50 84 M14 34 C24 31 34 31 42 35 M14 46 C24 43 34 43 42 47 M14 58 C24 55 32 55 40 59 M58 35 C66 31 76 31 86 34 M58 47 C66 43 76 43 86 46 M58 59 C66 55 74 55 82 58 M50 84 C50 90 50 95 50 100',
  // three people, shoulder to shoulder — community
  people:
    'M50 0 C50 8 50 14 50 18 C42 18 42 32 50 32 C58 32 58 18 50 18 M50 32 C36 34 30 46 30 60 L70 60 C70 46 64 34 50 32 M30 60 C30 52 26 44 20 42 C13 42 13 30 20 30 C27 30 27 42 20 42 C10 44 6 54 6 64 L30 64 M70 60 C70 52 74 44 80 42 C73 42 73 30 80 30 C87 30 87 42 80 42 C90 44 94 54 94 64 L70 64 M6 64 C20 70 36 72 50 72 C64 72 80 70 94 64 M50 72 C50 82 50 92 50 100',
  // an eye — vision
  eye:
    'M50 0 C50 10 50 20 50 28 C34 28 18 40 4 52 C18 64 34 76 50 76 C66 76 82 64 96 52 C82 40 66 28 50 28 M50 36 C41 36 34 43 34 52 C34 61 41 68 50 68 C59 68 66 61 66 52 C66 43 59 36 50 36 M50 46 C46.7 46 44 48.7 44 52 C44 55.3 46.7 58 50 58 C53.3 58 56 55.3 56 52 C56 48.7 53.3 46 50 46 M56 41 C59 42 61 44 62 47 M50 76 C50 86 50 94 50 100',
  // a compass rose — mission, the direction of travel
  compass:
    'M50 0 C50 6 50 10 50 12 C28 12 10 30 10 52 C10 74 28 92 50 92 C72 92 90 74 90 52 C90 30 72 12 50 12 L58 44 L84 52 L58 60 L50 88 L42 60 L16 52 L42 44 L50 16 M42 44 L58 60 M58 44 L42 60 M50 92 C50 96 50 98 50 100',
  // two loops knotted together — commitment
  knot:
    'M50 0 C50 10 46 22 36 30 C24 30 14 40 14 52 C14 64 24 74 36 74 C48 74 58 64 58 52 C58 40 48 30 36 30 M64 30 C52 30 42 40 42 52 C42 64 52 74 64 74 C76 74 86 64 86 52 C86 40 76 30 64 30 M64 74 C60 84 52 92 50 100',
  // a heart with a pulse running through — care
  heart:
    'M50 0 C50 10 50 18 50 26 C44 14 26 10 16 20 C6 30 8 46 18 56 L50 88 L82 56 C92 46 94 30 84 20 C74 10 56 14 50 26 M8 50 L30 50 L36 40 L44 62 L52 34 L60 56 L66 50 L92 50 M50 88 C50 92 50 96 50 100',
  // a speech mark — the Director's words
  quote:
    'M50 0 C50 10 46 18 40 24 C30 32 20 44 19 58 C19 66 25 73 32 73 C39 73 45 67 45 60 C45 53 39 47 32 47 C26 47 21 51 20 56 M76 24 C66 32 56 44 55 58 C55 66 61 73 68 73 C75 73 81 67 81 60 C81 53 75 47 68 47 C62 47 57 51 56 56 M68 73 C64 84 54 92 50 100',
  // a globe with meridians — the global goals
  globe:
    'M50 0 C50 6 50 10 50 12 C28 12 10 30 10 52 C10 74 28 92 50 92 C72 92 90 74 90 52 C90 30 72 12 50 12 C36 22 32 38 32 52 C32 66 36 82 50 92 C64 82 68 66 68 52 C68 38 64 22 50 12 L50 92 M14 36 C36 42 64 42 86 36 M10 52 L90 52 M14 68 C36 62 64 62 86 68 M50 92 C50 96 50 98 50 100',
  // a line that climbs — growth
  chart:
    'M50 0 C50 8 10 6 10 16 L10 86 L92 86 M10 86 C14 80 18 72 24 70 C30 68 32 74 38 72 C46 68 46 56 54 54 C60 52 62 60 68 58 C76 54 78 40 86 26 M74 30 L86 26 L88 38 M24 86 L24 94 M44 86 L44 94 M64 86 L64 94 M50 86 C50 92 50 96 50 100',
  // points joined into a web — the network
  nodes:
    'M50 0 C50 6 50 10 50 14 C44 14 44 24 50 24 C56 24 56 14 50 14 M50 24 L20 44 C14 42 10 50 16 54 C22 58 28 50 22 46 M20 54 L36 82 C30 84 32 94 40 92 C46 90 44 80 38 82 M42 86 L72 80 C74 74 84 76 82 84 C80 90 72 88 72 82 M80 76 L84 46 C78 44 80 34 88 36 C94 40 90 48 84 46 M84 38 L54 22 M24 50 L82 42 M50 24 L40 84 M50 24 L76 78 M40 88 C44 92 48 96 50 100',
  // a magnifying glass — research
  magnifier:
    'M50 0 C50 6 46 10 42 12 C24 12 10 26 10 44 C10 62 24 76 42 76 C60 76 74 62 74 44 C74 26 60 12 42 12 M24 38 C26 30 32 24 40 22 M66 68 L90 92 C92 96 86 98 84 94 L60 72 M86 96 C70 98 56 98 50 100',
  // a speech bubble — stories
  bubble:
    'M50 0 C50 6 50 10 50 14 C26 14 8 26 8 44 C8 58 20 70 36 72 L30 90 L52 72 C76 72 92 60 92 44 C92 26 74 14 50 14 M28 38 L72 38 M28 50 L60 50 M30 90 C40 94 46 96 50 100',
  // a camera — the gallery
  camera:
    'M50 0 C50 8 50 14 50 20 L38 20 L32 30 L12 30 C8 30 6 32 6 36 L6 78 C6 82 8 84 12 84 L88 84 C92 84 94 82 94 78 L94 36 C94 32 92 30 88 30 L68 30 L62 20 L50 20 M50 40 C40 40 32 48 32 57 C32 66 40 74 50 74 C60 74 68 66 68 57 C68 48 60 40 50 40 C44 44 42 52 46 58 M80 40 L86 40 M50 84 C50 92 50 96 50 100',
  // a seedling — young people growing into leaders
  seedling:
    'M50 0 C50 10 50 20 50 30 C50 44 50 60 50 76 M50 52 C36 52 24 44 20 28 C36 26 48 36 50 52 M50 42 C60 28 74 22 88 24 C86 40 72 50 50 50 M20 76 C34 72 66 72 80 76 M50 76 C50 86 50 94 50 100',
  // the end of the thread: a loose tangle, finishing in a small knot at the bottom — pull it to untangle
  tangle:
    'M50 0 C40 4 12 4 6 22 C0 42 20 54 40 45 C62 35 72 11 57 4 C41 -3 26 17 33 34 C41 56 73 66 89 53 C101 43 99 18 81 13 C61 8 39 40 29 58 C20 75 33 88 54 85 C77 82 93 68 87 51 C81 37 56 35 42 49 C30 62 16 47 25 33 C34 21 59 26 67 43 C75 60 64 76 56 83 C52 87 50 89 50 92 C44 92 42 98 48 99 C54 100 56 94 50 93 C46 92 47 97 50 100',
  // a megaphone — young voices
  megaphone:
    'M50 0 C50 8 44 14 36 18 L14 34 L14 58 L30 62 L36 82 C38 86 44 86 46 82 L42 64 L72 74 L72 18 L36 34 L14 34 M72 18 C80 26 84 36 84 46 C84 56 80 66 72 74 M86 30 L94 24 M88 46 L98 46 M86 62 L94 68 M42 82 C46 88 48 94 50 100',
}

/** Scale a motif's path from its 100-unit box into a box of `w` × `h` at (`x`, `y`). Aspect is kept; the drawing is centred. */
export function placeMotif(name, x, y, w, h) {
  const d = MOTIFS[name]
  if (!d) return { d: '', start: [x + w / 2, y], end: [x + w / 2, y + h] }
  const s = Math.min(w, h) / 100
  const ox = x + (w - 100 * s) / 2, oy = y + (h - 100 * s) / 2
  const out = d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, a, b) => `${(ox + Number(a) * s).toFixed(1)} ${(oy + Number(b) * s).toFixed(1)}`)
  return { d: out, start: [ox + 50 * s, oy], end: [ox + 50 * s, oy + 100 * s] }
}

/** A motif as a standalone pictogram: drop the lead-in from the top edge and the tail to the bottom. */
export function pictogram(name) {
  let s = (MOTIFS[name] ?? MOTIFS.knot).trim()
  const head = s.match(/^M50 0 C\S+ \S+ \S+ \S+ (\S+) (\S+)/)
  if (head) s = `M${head[1]} ${head[2]}` + s.slice(head[0].length)
  const at = s.lastIndexOf(' M'), tail = s.slice(at + 1)
  if (at > 0 && /^M\S+ \S+ C\S+ \S+ \S+ \S+ 50 100$/.test(tail)) s = s.slice(0, at)
  else s = s.replace(/ C\S+ \S+ \S+ \S+ 50 100$/, '')
  return s
}
