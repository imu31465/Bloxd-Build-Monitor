export const id = 32;
export const ids = [32];
export const modules = {
  44123: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Lt
    });
    const Lt = function() {
      let tt;
      return {
        onCreate: pt => {
          tt = pt
        },
        onPlayerAltAction: (pt, ht, Lt, Rt, At, bt) => {
          if (!bt || "Mesh" !== tt.getEntityType(bt)) return;
          const Ut = tt.getEntityName(bt);
          "Perks" === Ut ? tt.openShop(pt, !1, "Perks") : "Returning Bonus" === Ut && tt.openShop(pt, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);