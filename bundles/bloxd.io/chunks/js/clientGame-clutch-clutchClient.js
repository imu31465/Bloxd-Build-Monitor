export const id = 17;
export const ids = [17];
export const modules = {
  66384: (kk, Rk, jk) => {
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
          wk && "Mesh" === rk.getEntityType(wk) && "Quartermaster" === rk.getEntityName(wk) && rk.openShop(kk, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);