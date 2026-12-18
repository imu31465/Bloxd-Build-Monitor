export const id = 12;
export const ids = [12];
export const modules = {
  66005: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Me
    });
    const Me = function(ee, Pe, Ne) {
      let Me;
      return {
        onCreate: ee => {
          Me = ee
        },
        onPlayerAltAction: (ee, Pe, Ne, qe, ye, Ye) => {
          Ye && "Mesh" === Me.getEntityType(Ye) && ("Permanent Upgrades" === Me.getEntityName(Ye) ? Me.openShop(ee, !1, "Upgrades") : "Items" === Me.getEntityName(Ye) ? Me.openShop(ee, !1, "Items") : "Prestige" === Me.getEntityName(Ye) && Me.openShop(ee, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);