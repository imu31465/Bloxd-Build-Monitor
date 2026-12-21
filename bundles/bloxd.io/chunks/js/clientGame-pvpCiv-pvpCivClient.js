export const id = 30;
export const ids = [30];
export const modules = {
  66766: (kk, Rk, jk) => {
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
          null !== wk && "Mesh" === rk.getEntityType(wk) && "Weaponmaster" === rk.getEntityName(wk) && rk.openShop(kk, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);