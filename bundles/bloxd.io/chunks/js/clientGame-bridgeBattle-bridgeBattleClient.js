export const id = 11;
export const ids = [11];
export const modules = {
  42385: (FF, cF, IF) => {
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
          uF && "Mesh" === KF.getEntityType(uF) && ("Permanent Upgrades" === KF.getEntityName(uF) ? KF.openShop(FF, !1, "Upgrades") : "Items" === KF.getEntityName(uF) ? KF.openShop(FF, !1, "Items") : "Prestige" === KF.getEntityName(uF) && KF.openShop(FF, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);