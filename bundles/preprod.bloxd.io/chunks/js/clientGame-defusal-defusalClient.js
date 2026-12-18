export const id = 20;
export const ids = [20];
export const modules = {
  66229: (ee, Pe, Ne) => {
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
          Ye && "Mesh" === Me.getEntityType(Ye) && Me.openShop(ee, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);