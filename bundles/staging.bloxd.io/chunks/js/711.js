export const id = 711;
export const ids = [711];
export const modules = {
  67145: (FF, cF, IF) => {
    function KF(FF, cF, IF, KF, sF, AF, uF) {
      const iF = cF,
        bF = KF,
        oF = IF;
      FF[oF + 0] = iF[bF + 0], FF[oF + 1] = iF[bF + 1], FF[oF + 2] = iF[bF + 2], FF[oF + 3] = iF[bF + 3], FF[oF + 4] = iF[bF + 4], FF[oF + 5] = iF[bF + 5], FF[oF + 6] = iF[bF + 6], FF[oF + 7] = iF[bF + 7], FF[oF + 8] = iF[bF + 8], FF[oF + 9] = iF[bF + 9], FF[oF + 10] = iF[bF + 10], FF[oF + 11] = iF[bF + 11], FF[oF + 12] = iF[bF + 12] - sF, FF[oF + 13] = iF[bF + 13] - AF, FF[oF + 14] = iF[bF + 14] - uF, FF[oF + 15] = iF[bF + 15]
    }

    function sF(FF) {
      return (cF, IF, sF, AF) => {
        const uF = FF.camera;
        if (!uF) return void KF(cF, IF, sF, AF, 0, 0, 0);
        const iF = uF.worldMatrix;
        KF(cF, IF, sF, AF, iF[12], iF[13], iF[14])
      }
    }
    IF.r(cF), IF.d(cF, {
      makePackMeshWorld: () => sF,
      packMat4IntoF32WithOffset: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);