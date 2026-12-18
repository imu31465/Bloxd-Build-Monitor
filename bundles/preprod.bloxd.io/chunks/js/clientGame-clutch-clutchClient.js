export const id = 17;
export const ids = [17];
export const modules = {
  66083: (ee, Pe, Ne) => {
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
          Ye && "Mesh" === Me.getEntityType(Ye) && "Quartermaster" === Me.getEntityName(Ye) && Me.openShop(ee, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);