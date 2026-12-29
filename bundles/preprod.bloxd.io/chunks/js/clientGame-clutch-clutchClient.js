export const id = 16;
export const ids = [16];
export const modules = {
  66435: (kk, ek, Ck) => {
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
          wk && "Mesh" === Xk.getEntityType(wk) && "Quartermaster" === Xk.getEntityName(wk) && Xk.openShop(kk, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);