export const id = 16;
export const ids = [16];
export const modules = {
  43412: (ee, Qe, je) => {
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
          Re && "Mesh" === le.getEntityType(Re) && "Quartermaster" === le.getEntityName(Re) && le.openShop(ee, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);