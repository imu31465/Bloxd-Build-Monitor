export const id = 32;
export const ids = [32];
export const modules = {
  66870: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Xk
    });
    const Xk = function() {
      let kk;
      return {
        onCreate: ek => {
          kk = ek
        },
        onPlayerAltAction: (ek, Ck, Xk, Sk, Tk, wk) => {
          if (!wk || "Mesh" !== kk.getEntityType(wk)) return;
          const ik = kk.getEntityName(wk);
          "Perks" === ik ? kk.openShop(ek, !1, "Perks") : "Returning Bonus" === ik && kk.openShop(ek, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);