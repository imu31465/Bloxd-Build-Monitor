export const id = 11;
export const ids = [11];
export const modules = {
  41943: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Be
    });
    const Be = function(ee, Me, Pe) {
      let Be;
      return {
        onCreate: ee => {
          Be = ee
        },
        onPlayerAltAction: (ee, Me, Pe, fe, Ee, Ne) => {
          Ne && "Mesh" === Be.getEntityType(Ne) && ("Permanent Upgrades" === Be.getEntityName(Ne) ? Be.openShop(ee, !1, "Upgrades") : "Items" === Be.getEntityName(Ne) ? Be.openShop(ee, !1, "Items") : "Prestige" === Be.getEntityName(Ne) && Be.openShop(ee, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);