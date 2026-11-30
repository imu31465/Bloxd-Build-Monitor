export const id = 16;
export const ids = [16];
export const modules = {
  41592: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => aC
    });
    const oC = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      aC = function(CC, DC, lC) {
        let aC;
        return {
          onCreate: CC => {
            aC = CC
          },
          onPlayerAltAction: (CC, DC, lC, PC, AC, KC) => {
            oC.some((CC => CC[0] === DC && CC[2] === PC)) && aC.openShop(CC, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);