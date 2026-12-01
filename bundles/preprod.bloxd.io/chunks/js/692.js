export const id = 692;
export const ids = [692];
export const modules = {
  65812: (FF, jF, pF) => {
    function HF(FF, jF, pF, HF, oF, vF, WF) {
      const tF = jF,
        KF = HF,
        zF = pF;
      FF[zF + 0] = tF[KF + 0], FF[zF + 1] = tF[KF + 1], FF[zF + 2] = tF[KF + 2], FF[zF + 3] = tF[KF + 3], FF[zF + 4] = tF[KF + 4], FF[zF + 5] = tF[KF + 5], FF[zF + 6] = tF[KF + 6], FF[zF + 7] = tF[KF + 7], FF[zF + 8] = tF[KF + 8], FF[zF + 9] = tF[KF + 9], FF[zF + 10] = tF[KF + 10], FF[zF + 11] = tF[KF + 11], FF[zF + 12] = tF[KF + 12] - oF, FF[zF + 13] = tF[KF + 13] - vF, FF[zF + 14] = tF[KF + 14] - WF, FF[zF + 15] = tF[KF + 15]
    }

    function oF(FF) {
      return (jF, pF, oF, vF) => {
        const WF = FF.camera;
        if (!WF) return void HF(jF, pF, oF, vF, 0, 0, 0);
        const tF = WF.worldMatrix;
        HF(jF, pF, oF, vF, tF[12], tF[13], tF[14])
      }
    }
    pF.r(jF), pF.d(jF, {
      makePackMeshWorld: () => oF,
      packMat4IntoF32WithOffset: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);