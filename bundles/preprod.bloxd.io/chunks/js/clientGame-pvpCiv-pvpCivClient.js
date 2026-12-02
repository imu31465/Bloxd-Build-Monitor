export const id = 28;
export const ids = [28];
export const modules = {
  42663: (VV, XV, PV) => {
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
          null !== IV && "Mesh" === tV.getEntityType(IV) && "Weaponmaster" === tV.getEntityName(IV) && tV.openShop(VV, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);