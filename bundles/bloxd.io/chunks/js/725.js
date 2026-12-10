export const id = 725;
export const ids = [725];
export const modules = {
  68333: (ss, ws, Gs) => {
    function us(ss, ws, Gs, us, ns, cs, Es) {
      const Ks = ws,
        bs = us,
        os = Gs;
      ss[os + 0] = Ks[bs + 0], ss[os + 1] = Ks[bs + 1], ss[os + 2] = Ks[bs + 2], ss[os + 3] = Ks[bs + 3], ss[os + 4] = Ks[bs + 4], ss[os + 5] = Ks[bs + 5], ss[os + 6] = Ks[bs + 6], ss[os + 7] = Ks[bs + 7], ss[os + 8] = Ks[bs + 8], ss[os + 9] = Ks[bs + 9], ss[os + 10] = Ks[bs + 10], ss[os + 11] = Ks[bs + 11], ss[os + 12] = Ks[bs + 12] - ns, ss[os + 13] = Ks[bs + 13] - cs, ss[os + 14] = Ks[bs + 14] - Es, ss[os + 15] = Ks[bs + 15]
    }

    function ns(ss) {
      return (ws, Gs, ns, cs) => {
        const Es = ss.camera;
        if (!Es) return void us(ws, Gs, ns, cs, 0, 0, 0);
        const Ks = Es.worldMatrix;
        us(ws, Gs, ns, cs, Ks[12], Ks[13], Ks[14])
      }
    }
    Gs.r(ws), Gs.d(ws, {
      makePackMeshWorld: () => ns,
      packMat4IntoF32WithOffset: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);