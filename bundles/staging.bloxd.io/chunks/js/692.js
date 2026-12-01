export const id = 692;
export const ids = [692];
export const modules = {
  66095: (ee, Me, Pe) => {
    function Be(ee, Me, Pe, Be, fe, Ee, Ne) {
      const Qe = Me,
        Fe = Be,
        ge = Pe;
      ee[ge + 0] = Qe[Fe + 0], ee[ge + 1] = Qe[Fe + 1], ee[ge + 2] = Qe[Fe + 2], ee[ge + 3] = Qe[Fe + 3], ee[ge + 4] = Qe[Fe + 4], ee[ge + 5] = Qe[Fe + 5], ee[ge + 6] = Qe[Fe + 6], ee[ge + 7] = Qe[Fe + 7], ee[ge + 8] = Qe[Fe + 8], ee[ge + 9] = Qe[Fe + 9], ee[ge + 10] = Qe[Fe + 10], ee[ge + 11] = Qe[Fe + 11], ee[ge + 12] = Qe[Fe + 12] - fe, ee[ge + 13] = Qe[Fe + 13] - Ee, ee[ge + 14] = Qe[Fe + 14] - Ne, ee[ge + 15] = Qe[Fe + 15]
    }

    function fe(ee) {
      return (Me, Pe, fe, Ee) => {
        const Ne = ee.camera;
        if (!Ne) return void Be(Me, Pe, fe, Ee, 0, 0, 0);
        const Qe = Ne.worldMatrix;
        Be(Me, Pe, fe, Ee, Qe[12], Qe[13], Qe[14])
      }
    }
    Pe.r(Me), Pe.d(Me, {
      makePackMeshWorld: () => fe,
      packMat4IntoF32WithOffset: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);