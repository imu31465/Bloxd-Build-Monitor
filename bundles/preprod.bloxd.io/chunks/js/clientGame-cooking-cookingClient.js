export const id = 19;
export const ids = [19];
export const modules = {
  65639: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Tp
    });
    const Zp = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Tp = function(pp, op, gp) {
        let Tp;
        return {
          onCreate: pp => {
            Tp = pp
          },
          onPlayerAltAction: (pp, op, gp, zp, Op, Dp) => {
            Zp.some((pp => pp[0] === op && pp[2] === zp)) && Tp.openShop(pp, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);