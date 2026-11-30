export const id = 682;
export const ids = [682];
export const modules = {
  65245: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs, Ts, ws, Ds, Ks) {
      const ls = Qs,
        Fs = Ts,
        vs = fs;
      ss[vs + 0] = ls[Fs + 0], ss[vs + 1] = ls[Fs + 1], ss[vs + 2] = ls[Fs + 2], ss[vs + 3] = ls[Fs + 3], ss[vs + 4] = ls[Fs + 4], ss[vs + 5] = ls[Fs + 5], ss[vs + 6] = ls[Fs + 6], ss[vs + 7] = ls[Fs + 7], ss[vs + 8] = ls[Fs + 8], ss[vs + 9] = ls[Fs + 9], ss[vs + 10] = ls[Fs + 10], ss[vs + 11] = ls[Fs + 11], ss[vs + 12] = ls[Fs + 12] - ws, ss[vs + 13] = ls[Fs + 13] - Ds, ss[vs + 14] = ls[Fs + 14] - Ks, ss[vs + 15] = ls[Fs + 15]
    }

    function ws(ss) {
      return (Qs, fs, ws, Ds) => {
        const Ks = ss.camera;
        if (!Ks) return void Ts(Qs, fs, ws, Ds, 0, 0, 0);
        const ls = Ks.worldMatrix;
        Ts(Qs, fs, ws, Ds, ls[12], ls[13], ls[14])
      }
    }
    fs.r(Qs), fs.d(Qs, {
      makePackMeshWorld: () => ws,
      packMat4IntoF32WithOffset: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);