export const id = 29;
export const ids = [29];
export const modules = {
  44106: (tt, pt, ht) => {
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
          null !== bt && "Mesh" === Lt.getEntityType(bt) && "Weaponmaster" === Lt.getEntityName(bt) && Lt.openShop(tt, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);