export const id = 18;
export const ids = [18];
export const modules = {
  42619: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => as
    });
    const Ps = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      as = function(ss, Ms, qs) {
        let as;
        return {
          onCreate: ss => {
            as = ss
          },
          onPlayerAltAction: (ss, Ms, qs, Ys, bs, gs) => {
            Ps.some((ss => ss[0] === Ms && ss[2] === Ys)) && as.openShop(ss, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);