export const id = 20;
export const ids = [20];
export const modules = {
  66526: (kk, Rk, jk) => {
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
          wk && "Mesh" === rk.getEntityType(wk) && rk.openShop(kk, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);