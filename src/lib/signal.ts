// The signal line's shapes. Every shape is sampled at the same N points so two shapes can be blended
// point-by-point (a morph) without any morph plugin.
export type Shape = 'flat' | 'sine' | 'circuit' | 'pulse'
export const N = 240
export const W = 24 // viewBox width; x is centred on W/2
export const H = 1000

const mid = W / 2
const amp = 8

const fns: Record<Shape, (t: number) => number> = {
  flat: () => mid,
  sine: (t) => mid + amp * Math.sin(t * Math.PI * 2 * 7),
  // square-ish trace with short diagonals, like a routed PCB track
  circuit: (t) => mid + amp * Math.max(-1, Math.min(1, Math.sin(t * Math.PI * 2 * 4) * 5)),
  // ECG-style blip every 1/5 of the height
  pulse: (t) => {
    const p = (t * 5) % 1
    if (p < 0.42 || p > 0.6) return mid
    if (p < 0.47) return mid - amp * 0.4 * ((p - 0.42) / 0.05)
    if (p < 0.52) return mid + amp * ((p - 0.47) / 0.05) * 1.4 - amp * 0.4
    if (p < 0.56) return mid + amp - amp * 2 * ((p - 0.52) / 0.04)
    return mid - amp + amp * ((p - 0.56) / 0.04)
  },
}

export const sample = (s: Shape) => Array.from({ length: N }, (_, i) => fns[s](i / (N - 1)))

export const blend = (a: number[], b: number[], k: number) => a.map((x, i) => x + (b[i] - x) * k)

export const toPath = (xs: number[]) =>
  xs.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${((i / (N - 1)) * H).toFixed(1)}`).join('')
