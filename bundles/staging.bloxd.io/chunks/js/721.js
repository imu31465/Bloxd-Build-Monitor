export const id = 721;
export const ids = [721];
export const modules = {
  68275: (ee, Qe, je) => {
    function le(ee, Qe, je, le, Me, ae, Re) {
      const ne = Qe,
        Ye = le,
        re = je;
      ee[re + 0] = ne[Ye + 0], ee[re + 1] = ne[Ye + 1], ee[re + 2] = ne[Ye + 2], ee[re + 3] = ne[Ye + 3], ee[re + 4] = ne[Ye + 4], ee[re + 5] = ne[Ye + 5], ee[re + 6] = ne[Ye + 6], ee[re + 7] = ne[Ye + 7], ee[re + 8] = ne[Ye + 8], ee[re + 9] = ne[Ye + 9], ee[re + 10] = ne[Ye + 10], ee[re + 11] = ne[Ye + 11], ee[re + 12] = ne[Ye + 12] - Me, ee[re + 13] = ne[Ye + 13] - ae, ee[re + 14] = ne[Ye + 14] - Re, ee[re + 15] = ne[Ye + 15]
    }

    function Me(ee) {
      return (Qe, je, Me, ae) => {
        const Re = ee.camera;
        if (!Re) return void le(Qe, je, Me, ae, 0, 0, 0);
        const ne = Re.worldMatrix;
        le(Qe, je, Me, ae, ne[12], ne[13], ne[14])
      }
    }
    je.r(Qe), je.d(Qe, {
      makePackMeshWorld: () => Me,
      packMat4IntoF32WithOffset: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);