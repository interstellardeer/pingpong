// ZzFX - Zuper Zmart Zurround Zound Generator - v1.2.1
// https://github.com/KilledByAPixel/ZzFX

// @ts-ignore
const zzfxV = 0.3; // volume
// @ts-ignore
const zzfx = (p = 1, k = .05, b = 220, e = 0, r = 0, t = .1, q = 0, D = 1, u = 0, y = 0, v = 0, z = 0, l = 0, E = 0, A = 0, F = 0, c = 0, w = 1, m = 0, B = 0) => {
  let M = Math, R = 44100, d = 2 * M.PI, j = 2 * d / R, C = b * j, I = (0 < r ? 1 : -1) * d / 4, h = (k + e + r + t) * R | 0, x = 0, g = 0, n = 0, o = 1, a = 0, s = 0, f = 0, p1 = 0;
  if (h) {
    let X = new (window.AudioContext || (window as any).webkitAudioContext);
    let S = X.createBuffer(1, h, R);
    let G = X.createBufferSource();
    let b1 = S.getChannelData(0);
    for (f = 0; f < h; ++f) {
      if (++a > (q ? q * R : 500)) {
        a = 0;
        if (++s > 1) {
          s = 0;
          C = (b + (D ? D * b : 0)) * j;
        }
      }
      if (f < k * R) o = f / (k * R);
      else if (f < (k + e) * R) o = 1;
      else if (f < (k + e + r) * R) o = 1 - (f - (k + e) * R) / (r * R);
      else o = (h - f) / (t * R);
      o = o < 0 ? 0 : o;
      C += u * j;
      v += v * z;
      C *= 1 + y * M.sin(f * l);
      x += C;
      g += C * (1 - A * M.sin(f * F));
      n += o * M.sin(x);
      b1[f] = w * n;
    }
    G.buffer = S;
    G.connect(X.destination);
    G.start();
    return G;
  }
  return null;
}

export class AudioManager {
  public playTestSound(): void {
    // Simple 8-bit blip
    // [volume, randomness, frequency, attack, sustain, release, shape, shapeCurve, curve, slide, deltaSlide, pitchJump, pitchJumpTime, repeatTime, noise, modulation, bitCrush, delay, sustainVolume, decay]
    // @ts-ignore
    zzfx(...[.5, , 400, .01, , .1, 1, 1, , , , , , , , , .1]);
  }

  public playScoreSound(): void {
    // @ts-ignore
    zzfx(...[1, , 200, .1, .2, .2, 1, 3, , , , , , .1, , , , , .5]);
  }

  public playHitSound(): void {
    // @ts-ignore
    zzfx(...[.8, , 1000, , , .05, 3, 1, , , , , , , , , , , .5]);
  }
}
