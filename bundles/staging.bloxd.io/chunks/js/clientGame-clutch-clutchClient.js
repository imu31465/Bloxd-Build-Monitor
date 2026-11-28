export const id = 14;
export const ids = [14];
export const modules = {
  40798: (tt, jt, bt) => {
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
          Wt && "Mesh" === dt.getEntityType(Wt) && "Quartermaster" === dt.getEntityName(Wt) && dt.openShop(tt, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);