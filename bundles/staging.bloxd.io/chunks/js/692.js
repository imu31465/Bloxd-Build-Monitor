export const id = 692;
export const ids = [692];
export const modules = {
  65592: (rr, Lr, tr) => {
    function pr(rr, Lr, tr, pr, sr, Kr, Cr) {
      const br = Lr,
        kr = pr,
        Sr = tr;
      rr[Sr + 0] = br[kr + 0], rr[Sr + 1] = br[kr + 1], rr[Sr + 2] = br[kr + 2], rr[Sr + 3] = br[kr + 3], rr[Sr + 4] = br[kr + 4], rr[Sr + 5] = br[kr + 5], rr[Sr + 6] = br[kr + 6], rr[Sr + 7] = br[kr + 7], rr[Sr + 8] = br[kr + 8], rr[Sr + 9] = br[kr + 9], rr[Sr + 10] = br[kr + 10], rr[Sr + 11] = br[kr + 11], rr[Sr + 12] = br[kr + 12] - sr, rr[Sr + 13] = br[kr + 13] - Kr, rr[Sr + 14] = br[kr + 14] - Cr, rr[Sr + 15] = br[kr + 15]
    }

    function sr(rr) {
      return (Lr, tr, sr, Kr) => {
        const Cr = rr.camera;
        if (!Cr) return void pr(Lr, tr, sr, Kr, 0, 0, 0);
        const br = Cr.worldMatrix;
        pr(Lr, tr, sr, Kr, br[12], br[13], br[14])
      }
    }
    tr.r(Lr), tr.d(Lr, {
      makePackMeshWorld: () => sr,
      packMat4IntoF32WithOffset: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);