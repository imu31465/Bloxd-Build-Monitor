export const id = 11;
export const ids = [11];
export const modules = {
  42312: (VV, XV, PV) => {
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
          IV && "Mesh" === tV.getEntityType(IV) && ("Permanent Upgrades" === tV.getEntityName(IV) ? tV.openShop(VV, !1, "Upgrades") : "Items" === tV.getEntityName(IV) ? tV.openShop(VV, !1, "Items") : "Prestige" === tV.getEntityName(IV) && tV.openShop(VV, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);