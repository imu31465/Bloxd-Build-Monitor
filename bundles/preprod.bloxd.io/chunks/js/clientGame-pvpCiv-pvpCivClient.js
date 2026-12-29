export const id = 29;
export const ids = [29];
export const modules = {
  66831: (kk, ek, Ck) => {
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
          null !== wk && "Mesh" === Xk.getEntityType(wk) && "Weaponmaster" === Xk.getEntityName(wk) && Xk.openShop(kk, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);