export const id = 27;
export const ids = [27];
export const modules = {
  41117: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => dt
    });
    const dt = function(tt, jt, bt) {
      let dt;
      return {
        onCreate: tt => {
          dt = tt
        },
        onPlayerAltAction: (tt, jt, bt, qt, Kt, Wt) => {
          null !== Wt && "Mesh" === dt.getEntityType(Wt) && "Weaponmaster" === dt.getEntityName(Wt) && dt.openShop(tt, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);