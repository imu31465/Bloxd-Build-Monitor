export const id = 11;
export const ids = [11];
export const modules = {
  43382: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => le
    });
    const le = function(ee, Qe, je) {
      let le;
      return {
        onCreate: ee => {
          le = ee
        },
        onPlayerAltAction: (ee, Qe, je, Me, ae, Re) => {
          Re && "Mesh" === le.getEntityType(Re) && ("Permanent Upgrades" === le.getEntityName(Re) ? le.openShop(ee, !1, "Upgrades") : "Items" === le.getEntityName(Re) ? le.openShop(ee, !1, "Items") : "Prestige" === le.getEntityName(Re) && le.openShop(ee, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);