export const id = 12;
export const ids = [12];
export const modules = {
  66888: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => pI
    });
    const pI = function(II, JI, iI) {
      let pI;
      return {
        onCreate: II => {
          pI = II
        },
        onPlayerAltAction: (II, JI, iI, rI, mI, EI) => {
          EI && "Mesh" === pI.getEntityType(EI) && ("Permanent Upgrades" === pI.getEntityName(EI) ? pI.openShop(II, !1, "Upgrades") : "Items" === pI.getEntityName(EI) ? pI.openShop(II, !1, "Items") : "Prestige" === pI.getEntityName(EI) && pI.openShop(II, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);