export const id = 19;
export const ids = [19];
export const modules = {
  43555: (ee, Qe, je) => {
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
          Re && "Mesh" === le.getEntityType(Re) && le.openShop(ee, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);