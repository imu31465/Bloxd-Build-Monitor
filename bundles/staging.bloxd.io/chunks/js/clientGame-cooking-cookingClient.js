export const id = 16;
export const ids = [16];
export const modules = {
  40934: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => qt
    });
    const dt = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      qt = function(tt, jt, bt) {
        let qt;
        return {
          onCreate: tt => {
            qt = tt
          },
          onPlayerAltAction: (tt, jt, bt, Kt, Wt, Dt) => {
            dt.some((tt => tt[0] === jt && tt[2] === Kt)) && qt.openShop(tt, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);