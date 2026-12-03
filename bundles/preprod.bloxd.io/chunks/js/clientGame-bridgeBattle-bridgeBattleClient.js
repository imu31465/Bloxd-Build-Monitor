export const id = 11;
export const ids = [11];
export const modules = {
  42570: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => WI
    });
    const WI = function(II, RI, sI) {
      let WI;
      return {
        onCreate: II => {
          WI = II
        },
        onPlayerAltAction: (II, RI, sI, QI, TI, eI) => {
          eI && "Mesh" === WI.getEntityType(eI) && ("Permanent Upgrades" === WI.getEntityName(eI) ? WI.openShop(II, !1, "Upgrades") : "Items" === WI.getEntityName(eI) ? WI.openShop(II, !1, "Items") : "Prestige" === WI.getEntityName(eI) && WI.openShop(II, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);