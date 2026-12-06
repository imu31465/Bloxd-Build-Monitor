export const id = 18;
export const ids = [18];
export const modules = {
  42706: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => os
    });
    const ks = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      os = function(ss, Cs, ts) {
        let os;
        return {
          onCreate: ss => {
            os = ss
          },
          onPlayerAltAction: (ss, Cs, ts, Es, Ps, Os) => {
            ks.some((ss => ss[0] === Cs && ss[2] === Es)) && os.openShop(ss, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);