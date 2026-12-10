export const id = 19;
export const ids = [19];
export const modules = {
  64493: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => ef
    });
    const bf = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      ef = function(ff, tf, If) {
        let ef;
        return {
          onCreate: ff => {
            ef = ff
          },
          onPlayerAltAction: (ff, tf, If, Lf, nf, Ef) => {
            bf.some((ff => ff[0] === tf && ff[2] === Lf)) && ef.openShop(ff, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);