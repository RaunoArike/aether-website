import type { Person } from '@/data/people'

// For each photo: the middle of the face and its width, as shares of the photo's width and height, and the brightness
// and contrast that give all faces about the same tones once they are printed in one colour.
const faces: Record<string, [x: number, y: number, width: number, brightness: number, contrast: number]> = {
  'Rauno Arike': [0.537, 0.521, 0.422, 0.86, 1.6],
  'Dennis Akar': [0.574, 0.49, 0.3, 1.62, 1.17],
  'Vladimir Ivanov': [0.501, 0.55, 0.437, 1.21, 0.88],
  'Joey Yudelson': [0.53, 0.579, 0.35, 1.29, 1.48],
  'Rohan Subramani': [0.511, 0.403, 0.325, 1.31, 1.16],
  'Francis Rhys Ward': [0.474, 0.507, 0.389, 1.09, 1.28],
}

/**
 * Style of an <img> in a square, clipped box, so that the face takes up `share` of the box and sits in its middle.
 * It also sets `--print`, the filter for a print in one colour.
 */
export function faceCrop(p: Person, share = 0.5): string {
  const [x, y, w, brightness, contrast] = faces[p.name] ?? [0.5, 0.5, 0.5, 1, 1]
  const ratio = p.img.height / p.img.width
  const width = Math.max(share / w, 1, 1 / ratio) // never smaller than the box
  const height = width * ratio
  const place = (middle: number, size: number) => Math.min(0, Math.max(1 - size, 0.5 - middle * size))
  const pct = (v: number) => `${(v * 100).toFixed(2)}%`
  return `position:absolute;max-width:none;width:${pct(width)};height:${pct(height)};left:${pct(place(x, width))};top:${pct(place(y, height))};--print:grayscale(1) brightness(${brightness}) contrast(${contrast})`
}
