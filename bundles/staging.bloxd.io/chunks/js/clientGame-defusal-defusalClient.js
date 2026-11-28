export const id = 17;
export const ids = [17];
export const modules = {
  40938: (tt, jt, bt) => {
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
          Wt && "Mesh" === dt.getEntityType(Wt) && dt.openShop(tt, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);