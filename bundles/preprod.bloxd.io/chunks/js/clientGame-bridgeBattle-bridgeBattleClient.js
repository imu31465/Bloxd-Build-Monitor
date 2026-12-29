export const id = 11;
export const ids = [11];
export const modules = {
  66328: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Xk
    });
    const Xk = function(kk, ek, Ck) {
      let Xk;
      return {
        onCreate: kk => {
          Xk = kk
        },
        onPlayerAltAction: (kk, ek, Ck, Sk, Tk, wk) => {
          wk && "Mesh" === Xk.getEntityType(wk) && ("Permanent Upgrades" === Xk.getEntityName(wk) ? Xk.openShop(kk, !1, "Upgrades") : "Items" === Xk.getEntityName(wk) ? Xk.openShop(kk, !1, "Items") : "Prestige" === Xk.getEntityName(wk) && Xk.openShop(kk, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);