export const id = 10;
export const ids = [10];
export const modules = {
  40767: (tt, jt, bt) => {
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
          Wt && "Mesh" === dt.getEntityType(Wt) && ("Permanent Upgrades" === dt.getEntityName(Wt) ? dt.openShop(tt, !1, "Upgrades") : "Items" === dt.getEntityName(Wt) ? dt.openShop(tt, !1, "Items") : "Prestige" === dt.getEntityName(Wt) && dt.openShop(tt, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);