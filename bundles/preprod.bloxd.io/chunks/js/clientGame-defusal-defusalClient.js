export const id = 19;
export const ids = [19];
export const modules = {
  66596: (kk, ek, Ck) => {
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
          wk && "Mesh" === Xk.getEntityType(wk) && Xk.openShop(kk, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);