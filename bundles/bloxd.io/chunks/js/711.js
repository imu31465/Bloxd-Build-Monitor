export const id = 711;
export const ids = [711];
export const modules = {
  67266: (ss, Cs, ts) => {
    function ks(ss, Cs, ts, ks, os, Es, Ps) {
      const Os = Cs,
        zs = ks,
        hs = ts;
      ss[hs + 0] = Os[zs + 0], ss[hs + 1] = Os[zs + 1], ss[hs + 2] = Os[zs + 2], ss[hs + 3] = Os[zs + 3], ss[hs + 4] = Os[zs + 4], ss[hs + 5] = Os[zs + 5], ss[hs + 6] = Os[zs + 6], ss[hs + 7] = Os[zs + 7], ss[hs + 8] = Os[zs + 8], ss[hs + 9] = Os[zs + 9], ss[hs + 10] = Os[zs + 10], ss[hs + 11] = Os[zs + 11], ss[hs + 12] = Os[zs + 12] - os, ss[hs + 13] = Os[zs + 13] - Es, ss[hs + 14] = Os[zs + 14] - Ps, ss[hs + 15] = Os[zs + 15]
    }

    function os(ss) {
      return (Cs, ts, os, Es) => {
        const Ps = ss.camera;
        if (!Ps) return void ks(Cs, ts, os, Es, 0, 0, 0);
        const Os = Ps.worldMatrix;
        ks(Cs, ts, os, Es, Os[12], Os[13], Os[14])
      }
    }
    ts.r(Cs), ts.d(Cs, {
      makePackMeshWorld: () => os,
      packMat4IntoF32WithOffset: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);