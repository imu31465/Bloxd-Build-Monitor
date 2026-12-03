export const id = 712;
export const ids = [712];
export const modules = {
  67182: (II, RI, sI) => {
    function WI(II, RI, sI, WI, QI, TI, eI) {
      const gI = RI,
        MI = WI,
        OI = sI;
      II[OI + 0] = gI[MI + 0], II[OI + 1] = gI[MI + 1], II[OI + 2] = gI[MI + 2], II[OI + 3] = gI[MI + 3], II[OI + 4] = gI[MI + 4], II[OI + 5] = gI[MI + 5], II[OI + 6] = gI[MI + 6], II[OI + 7] = gI[MI + 7], II[OI + 8] = gI[MI + 8], II[OI + 9] = gI[MI + 9], II[OI + 10] = gI[MI + 10], II[OI + 11] = gI[MI + 11], II[OI + 12] = gI[MI + 12] - QI, II[OI + 13] = gI[MI + 13] - TI, II[OI + 14] = gI[MI + 14] - eI, II[OI + 15] = gI[MI + 15]
    }

    function QI(II) {
      return (RI, sI, QI, TI) => {
        const eI = II.camera;
        if (!eI) return void WI(RI, sI, QI, TI, 0, 0, 0);
        const gI = eI.worldMatrix;
        WI(RI, sI, QI, TI, gI[12], gI[13], gI[14])
      }
    }
    sI.r(RI), sI.d(RI, {
      makePackMeshWorld: () => QI,
      packMat4IntoF32WithOffset: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);