export const id = 29;
export const ids = [29];
export const modules = {
  42743: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => KF
    });
    const KF = function(FF, cF, IF) {
      let KF;
      return {
        onCreate: FF => {
          KF = FF
        },
        onPlayerAltAction: (FF, cF, IF, sF, AF, uF) => {
          null !== uF && "Mesh" === KF.getEntityType(uF) && "Weaponmaster" === KF.getEntityName(uF) && KF.openShop(FF, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);