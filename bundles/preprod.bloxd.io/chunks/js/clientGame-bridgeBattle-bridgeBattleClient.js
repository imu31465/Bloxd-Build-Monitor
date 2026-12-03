export const id = 11;
export const ids = [11];
export const modules = {
  42738: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => tU
    });
    const tU = function(UU, uU, FU) {
      let tU;
      return {
        onCreate: UU => {
          tU = UU
        },
        onPlayerAltAction: (UU, uU, FU, aU, gU, pU) => {
          pU && "Mesh" === tU.getEntityType(pU) && ("Permanent Upgrades" === tU.getEntityName(pU) ? tU.openShop(UU, !1, "Upgrades") : "Items" === tU.getEntityName(pU) ? tU.openShop(UU, !1, "Items") : "Prestige" === tU.getEntityName(pU) && tU.openShop(UU, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);