export const id = 12;
export const ids = [12];
export const modules = {
  66547: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => nU
    });
    const nU = function(UU, jU, eU) {
      let nU;
      return {
        onCreate: UU => {
          nU = UU
        },
        onPlayerAltAction: (UU, jU, eU, FU, OU, pU) => {
          pU && "Mesh" === nU.getEntityType(pU) && ("Permanent Upgrades" === nU.getEntityName(pU) ? nU.openShop(UU, !1, "Upgrades") : "Items" === nU.getEntityName(pU) ? nU.openShop(UU, !1, "Items") : "Prestige" === nU.getEntityName(pU) && nU.openShop(UU, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);