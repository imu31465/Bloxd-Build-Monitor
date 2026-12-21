export const id = 33;
export const ids = [33];
export const modules = {
  66782: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => rk
    });
    const rk = function() {
      let kk;
      return {
        onCreate: Rk => {
          kk = Rk
        },
        onPlayerAltAction: (Rk, jk, rk, Yk, Qk, wk) => {
          if (!wk || "Mesh" !== kk.getEntityType(wk)) return;
          const Tk = kk.getEntityName(wk);
          "Perks" === Tk ? kk.openShop(Rk, !1, "Perks") : "Returning Bonus" === Tk && kk.openShop(Rk, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);