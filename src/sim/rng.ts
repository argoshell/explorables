// A small seeded random number generator (sfc32, seeded through splitmix32). Simulations always use this and never
// Math.random, so that every run, test and figure can be repeated exactly from its seed. It uses 32-bit integer
// arithmetic only, so every JavaScript engine gives the same numbers.

export type RngState = [number, number, number, number];

export class Rng {
  private s: RngState;

  constructor(seed = 1) {
    let h = seed | 0;
    const mix = () => {
      h = (h + 0x9e3779b9) | 0;
      let t = h ^ (h >>> 16);
      t = Math.imul(t, 0x21f0aaad);
      t ^= t >>> 15;
      t = Math.imul(t, 0x735a2d97);
      return (t ^ (t >>> 15)) | 0;
    };
    this.s = [mix(), mix(), mix(), 1];
    for (let k = 0; k < 12; k++) this.next();
  }

  /** Uniform in [0, 1). */
  next(): number {
    const s = this.s;
    const t = (((s[0] + s[1]) | 0) + s[3]) | 0;
    s[3] = (s[3] + 1) | 0;
    s[0] = s[1] ^ (s[1] >>> 9);
    s[1] = (s[2] + (s[2] << 3)) | 0;
    s[2] = (((s[2] << 21) | (s[2] >>> 11)) + t) | 0;
    return (t >>> 0) / 4294967296;
  }

  /** Uniform in [min, max). */
  uniform(min: number, max: number): number { return min + (max - min) * this.next(); }

  /** Uniform integer from min to max, both included. */
  int(min: number, max: number): number { return min + Math.floor(this.next() * (max - min + 1)); }

  /** The generator's state, to continue the same sequence later. */
  snapshot(): RngState { return [...this.s]; }

  static from(state: RngState): Rng {
    const r = new Rng();
    r.s = [...state];
    return r;
  }
}
