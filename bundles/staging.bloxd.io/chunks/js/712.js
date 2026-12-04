export const id = 712;
export const ids = [712];
export const modules = {
  67278: (ss, ds, xs) => {
    function fs(ss, ds, xs, fs, Bs, Gs, Ys) {
      const Xs = ds,
        rs = fs,
        Es = xs;
      ss[Es + 0] = Xs[rs + 0], ss[Es + 1] = Xs[rs + 1], ss[Es + 2] = Xs[rs + 2], ss[Es + 3] = Xs[rs + 3], ss[Es + 4] = Xs[rs + 4], ss[Es + 5] = Xs[rs + 5], ss[Es + 6] = Xs[rs + 6], ss[Es + 7] = Xs[rs + 7], ss[Es + 8] = Xs[rs + 8], ss[Es + 9] = Xs[rs + 9], ss[Es + 10] = Xs[rs + 10], ss[Es + 11] = Xs[rs + 11], ss[Es + 12] = Xs[rs + 12] - Bs, ss[Es + 13] = Xs[rs + 13] - Gs, ss[Es + 14] = Xs[rs + 14] - Ys, ss[Es + 15] = Xs[rs + 15]
    }

    function Bs(ss) {
      return (ds, xs, Bs, Gs) => {
        const Ys = ss.camera;
        if (!Ys) return void fs(ds, xs, Bs, Gs, 0, 0, 0);
        const Xs = Ys.worldMatrix;
        fs(ds, xs, Bs, Gs, Xs[12], Xs[13], Xs[14])
      }
    }
    xs.r(ds), xs.d(ds, {
      makePackMeshWorld: () => Bs,
      packMat4IntoF32WithOffset: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);