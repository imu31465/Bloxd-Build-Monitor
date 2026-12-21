export const id = 12;
export const ids = [12];
export const modules = {
  66324: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => rk
    });
    const rk = function(kk, Rk, jk) {
      let rk;
      return {
        onCreate: kk => {
          rk = kk
        },
        onPlayerAltAction: (kk, Rk, jk, Yk, Qk, wk) => {
          wk && "Mesh" === rk.getEntityType(wk) && ("Permanent Upgrades" === rk.getEntityName(wk) ? rk.openShop(kk, !1, "Upgrades") : "Items" === rk.getEntityName(wk) ? rk.openShop(kk, !1, "Items") : "Prestige" === rk.getEntityName(wk) && rk.openShop(kk, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);