export const id = 11;
export const ids = [11];
export const modules = {
  43734: (tt, pt, ht) => {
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
          bt && "Mesh" === Lt.getEntityType(bt) && ("Permanent Upgrades" === Lt.getEntityName(bt) ? Lt.openShop(tt, !1, "Upgrades") : "Items" === Lt.getEntityName(bt) ? Lt.openShop(tt, !1, "Items") : "Prestige" === Lt.getEntityName(bt) && Lt.openShop(tt, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);