export const id = 19;
export const ids = [19];
export const modules = {
  66523: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Yk
    });
    const rk = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Yk = function(kk, Rk, jk) {
        let Yk;
        return {
          onCreate: kk => {
            Yk = kk
          },
          onPlayerAltAction: (kk, Rk, jk, Qk, wk, Tk) => {
            rk.some((kk => kk[0] === Rk && kk[2] === Qk)) && Yk.openShop(kk, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);