export const id = 10;
export const ids = [10];
export const modules = {
  41402: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => oC
    });
    const oC = function(CC, DC, lC) {
      let oC;
      return {
        onCreate: CC => {
          oC = CC
        },
        onPlayerAltAction: (CC, DC, lC, aC, PC, AC) => {
          AC && "Mesh" === oC.getEntityType(AC) && ("Permanent Upgrades" === oC.getEntityName(AC) ? oC.openShop(CC, !1, "Upgrades") : "Items" === oC.getEntityName(AC) ? oC.openShop(CC, !1, "Items") : "Prestige" === oC.getEntityName(AC) && oC.openShop(CC, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);