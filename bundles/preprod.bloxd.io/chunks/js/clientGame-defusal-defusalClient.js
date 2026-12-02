export const id = 18;
export const ids = [18];
export const modules = {
  42474: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => tV
    });
    const tV = function(VV, XV, PV) {
      let tV;
      return {
        onCreate: VV => {
          tV = VV
        },
        onPlayerAltAction: (VV, XV, PV, pV, fV, IV) => {
          IV && "Mesh" === tV.getEntityType(IV) && tV.openShop(VV, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);