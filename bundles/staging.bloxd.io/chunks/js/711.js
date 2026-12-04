export const id = 711;
export const ids = [711];
export const modules = {
  67392: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs, Ps, as, Ys, bs) {
      const gs = Ms,
        vs = Ps,
        Fs = qs;
      ss[Fs + 0] = gs[vs + 0], ss[Fs + 1] = gs[vs + 1], ss[Fs + 2] = gs[vs + 2], ss[Fs + 3] = gs[vs + 3], ss[Fs + 4] = gs[vs + 4], ss[Fs + 5] = gs[vs + 5], ss[Fs + 6] = gs[vs + 6], ss[Fs + 7] = gs[vs + 7], ss[Fs + 8] = gs[vs + 8], ss[Fs + 9] = gs[vs + 9], ss[Fs + 10] = gs[vs + 10], ss[Fs + 11] = gs[vs + 11], ss[Fs + 12] = gs[vs + 12] - as, ss[Fs + 13] = gs[vs + 13] - Ys, ss[Fs + 14] = gs[vs + 14] - bs, ss[Fs + 15] = gs[vs + 15]
    }

    function as(ss) {
      return (Ms, qs, as, Ys) => {
        const bs = ss.camera;
        if (!bs) return void Ps(Ms, qs, as, Ys, 0, 0, 0);
        const gs = bs.worldMatrix;
        Ps(Ms, qs, as, Ys, gs[12], gs[13], gs[14])
      }
    }
    qs.r(Ms), qs.d(Ms, {
      makePackMeshWorld: () => as,
      packMat4IntoF32WithOffset: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);