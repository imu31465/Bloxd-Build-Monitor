export const id = 19;
export const ids = [19];
export const modules = {
  67118: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => rI
    });
    const pI = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      rI = function(II, JI, iI) {
        let rI;
        return {
          onCreate: II => {
            rI = II
          },
          onPlayerAltAction: (II, JI, iI, mI, EI, gI) => {
            pI.some((II => II[0] === JI && II[2] === mI)) && rI.openShop(II, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);