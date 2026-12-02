export const id = 17;
export const ids = [17];
export const modules = {
  42471: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => pV
    });
    const tV = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      pV = function(VV, XV, PV) {
        let pV;
        return {
          onCreate: VV => {
            pV = VV
          },
          onPlayerAltAction: (VV, XV, PV, fV, IV, SV) => {
            tV.some((VV => VV[0] === XV && VV[2] === fV)) && pV.openShop(VV, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);