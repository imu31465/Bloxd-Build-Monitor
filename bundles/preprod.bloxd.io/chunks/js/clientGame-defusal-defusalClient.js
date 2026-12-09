export const id = 19;
export const ids = [19];
export const modules = {
  43903: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Lt
    });
    const Lt = function(tt, pt, ht) {
      let Lt;
      return {
        onCreate: tt => {
          Lt = tt
        },
        onPlayerAltAction: (tt, pt, ht, Rt, At, bt) => {
          bt && "Mesh" === Lt.getEntityType(bt) && Lt.openShop(tt, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);