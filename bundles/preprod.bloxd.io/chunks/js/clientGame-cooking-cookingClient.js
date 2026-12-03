export const id = 18;
export const ids = [18];
export const modules = {
  42753: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => QI
    });
    const WI = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      QI = function(II, RI, sI) {
        let QI;
        return {
          onCreate: II => {
            QI = II
          },
          onPlayerAltAction: (II, RI, sI, TI, eI, gI) => {
            WI.some((II => II[0] === RI && II[2] === TI)) && QI.openShop(II, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);