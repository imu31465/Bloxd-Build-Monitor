export const id = 677;
export const ids = [677];
export const modules = {
  64871: (XX, RX, CX) => {
    function fX(XX, RX, CX, fX, aX, nX, AX) {
      const oX = RX,
        iX = fX,
        LX = CX;
      XX[LX + 0] = oX[iX + 0], XX[LX + 1] = oX[iX + 1], XX[LX + 2] = oX[iX + 2], XX[LX + 3] = oX[iX + 3], XX[LX + 4] = oX[iX + 4], XX[LX + 5] = oX[iX + 5], XX[LX + 6] = oX[iX + 6], XX[LX + 7] = oX[iX + 7], XX[LX + 8] = oX[iX + 8], XX[LX + 9] = oX[iX + 9], XX[LX + 10] = oX[iX + 10], XX[LX + 11] = oX[iX + 11], XX[LX + 12] = oX[iX + 12] - aX, XX[LX + 13] = oX[iX + 13] - nX, XX[LX + 14] = oX[iX + 14] - AX, XX[LX + 15] = oX[iX + 15]
    }

    function aX(XX) {
      return (RX, CX, aX, nX) => {
        const AX = XX.camera;
        if (!AX) return void fX(RX, CX, aX, nX, 0, 0, 0);
        const oX = AX.worldMatrix;
        fX(RX, CX, aX, nX, oX[12], oX[13], oX[14])
      }
    }
    CX.r(RX), CX.d(RX, {
      makePackMeshWorld: () => aX,
      packMat4IntoF32WithOffset: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);