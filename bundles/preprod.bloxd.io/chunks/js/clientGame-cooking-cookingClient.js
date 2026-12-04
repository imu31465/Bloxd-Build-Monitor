export const id = 18;
export const ids = [18];
export const modules = {
  42848: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Bs
    });
    const fs = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Bs = function(ss, ds, xs) {
        let Bs;
        return {
          onCreate: ss => {
            Bs = ss
          },
          onPlayerAltAction: (ss, ds, xs, Gs, Ys, Xs) => {
            fs.some((ss => ss[0] === ds && ss[2] === Gs)) && Bs.openShop(ss, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);