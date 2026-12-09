export const id = 16;
export const ids = [16];
export const modules = {
  43766: (tt, pt, ht) => {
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
          bt && "Mesh" === Lt.getEntityType(bt) && "Quartermaster" === Lt.getEntityName(bt) && Lt.openShop(tt, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);