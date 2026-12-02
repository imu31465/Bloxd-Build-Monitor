export const id = 694;
export const ids = [694];
export const modules = {
  65970: (VV, XV, PV) => {
    function tV(VV, XV, PV, tV, pV, fV, IV) {
      const SV = XV,
        gV = tV,
        jV = PV;
      VV[jV + 0] = SV[gV + 0], VV[jV + 1] = SV[gV + 1], VV[jV + 2] = SV[gV + 2], VV[jV + 3] = SV[gV + 3], VV[jV + 4] = SV[gV + 4], VV[jV + 5] = SV[gV + 5], VV[jV + 6] = SV[gV + 6], VV[jV + 7] = SV[gV + 7], VV[jV + 8] = SV[gV + 8], VV[jV + 9] = SV[gV + 9], VV[jV + 10] = SV[gV + 10], VV[jV + 11] = SV[gV + 11], VV[jV + 12] = SV[gV + 12] - pV, VV[jV + 13] = SV[gV + 13] - fV, VV[jV + 14] = SV[gV + 14] - IV, VV[jV + 15] = SV[gV + 15]
    }

    function pV(VV) {
      return (XV, PV, pV, fV) => {
        const IV = VV.camera;
        if (!IV) return void tV(XV, PV, pV, fV, 0, 0, 0);
        const SV = IV.worldMatrix;
        tV(XV, PV, pV, fV, SV[12], SV[13], SV[14])
      }
    }
    PV.r(XV), PV.d(XV, {
      makePackMeshWorld: () => pV,
      packMat4IntoF32WithOffset: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);