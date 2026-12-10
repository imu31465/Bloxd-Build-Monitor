export const id = 725;
export const ids = [725];
export const modules = {
  68652: (NN, nN, eN) => {
    function tN(NN, nN, eN, tN, ON, VN, uN) {
      const KN = nN,
        HN = tN,
        FN = eN;
      NN[FN + 0] = KN[HN + 0], NN[FN + 1] = KN[HN + 1], NN[FN + 2] = KN[HN + 2], NN[FN + 3] = KN[HN + 3], NN[FN + 4] = KN[HN + 4], NN[FN + 5] = KN[HN + 5], NN[FN + 6] = KN[HN + 6], NN[FN + 7] = KN[HN + 7], NN[FN + 8] = KN[HN + 8], NN[FN + 9] = KN[HN + 9], NN[FN + 10] = KN[HN + 10], NN[FN + 11] = KN[HN + 11], NN[FN + 12] = KN[HN + 12] - ON, NN[FN + 13] = KN[HN + 13] - VN, NN[FN + 14] = KN[HN + 14] - uN, NN[FN + 15] = KN[HN + 15]
    }

    function ON(NN) {
      return (nN, eN, ON, VN) => {
        const uN = NN.camera;
        if (!uN) return void tN(nN, eN, ON, VN, 0, 0, 0);
        const KN = uN.worldMatrix;
        tN(nN, eN, ON, VN, KN[12], KN[13], KN[14])
      }
    }
    eN.r(nN), eN.d(nN, {
      makePackMeshWorld: () => ON,
      packMat4IntoF32WithOffset: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);