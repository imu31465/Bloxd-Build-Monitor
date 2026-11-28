export const id = 677;
export const ids = [677];
export const modules = {
  64968: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      const PJ = ZJ,
        xJ = eJ,
        FJ = cJ;
      JJ[FJ + 0] = PJ[xJ + 0], JJ[FJ + 1] = PJ[xJ + 1], JJ[FJ + 2] = PJ[xJ + 2], JJ[FJ + 3] = PJ[xJ + 3], JJ[FJ + 4] = PJ[xJ + 4], JJ[FJ + 5] = PJ[xJ + 5], JJ[FJ + 6] = PJ[xJ + 6], JJ[FJ + 7] = PJ[xJ + 7], JJ[FJ + 8] = PJ[xJ + 8], JJ[FJ + 9] = PJ[xJ + 9], JJ[FJ + 10] = PJ[xJ + 10], JJ[FJ + 11] = PJ[xJ + 11], JJ[FJ + 12] = PJ[xJ + 12] - sJ, JJ[FJ + 13] = PJ[xJ + 13] - nJ, JJ[FJ + 14] = PJ[xJ + 14] - WJ, JJ[FJ + 15] = PJ[xJ + 15]
    }

    function sJ(JJ) {
      return (ZJ, cJ, sJ, nJ) => {
        const WJ = JJ.camera;
        if (!WJ) return void eJ(ZJ, cJ, sJ, nJ, 0, 0, 0);
        const PJ = WJ.worldMatrix;
        eJ(ZJ, cJ, sJ, nJ, PJ[12], PJ[13], PJ[14])
      }
    }
    cJ.r(ZJ), cJ.d(ZJ, {
      makePackMeshWorld: () => sJ,
      packMat4IntoF32WithOffset: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);