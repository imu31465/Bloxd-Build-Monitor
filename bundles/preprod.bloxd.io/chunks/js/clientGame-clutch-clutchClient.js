export const id = 15;
export const ids = [15];
export const modules = {
  42336: (VV, XV, PV) => {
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
          IV && "Mesh" === tV.getEntityType(IV) && "Quartermaster" === tV.getEntityName(IV) && tV.openShop(VV, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);