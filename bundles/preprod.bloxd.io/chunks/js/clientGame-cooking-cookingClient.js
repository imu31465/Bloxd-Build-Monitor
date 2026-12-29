export const id = 18;
export const ids = [18];
export const modules = {
  66594: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Sk
    });
    const Xk = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Sk = function(kk, ek, Ck) {
        let Sk;
        return {
          onCreate: kk => {
            Sk = kk
          },
          onPlayerAltAction: (kk, ek, Ck, Tk, wk, ik) => {
            Xk.some((kk => kk[0] === ek && kk[2] === Tk)) && Sk.openShop(kk, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);