export const id = 30;
export const ids = [30];
export const modules = {
  41133: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => dt
    });
    const dt = function() {
      let tt;
      return {
        onCreate: jt => {
          tt = jt
        },
        onPlayerAltAction: (jt, bt, dt, qt, Kt, Wt) => {
          if (!Wt || "Mesh" !== tt.getEntityType(Wt)) return;
          const Dt = tt.getEntityName(Wt);
          "Perks" === Dt ? tt.openShop(jt, !1, "Perks") : "Returning Bonus" === Dt && tt.openShop(jt, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);