export const id = 16;
export const ids = [16];
export const modules = {
  41080: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => sJ
    });
    const eJ = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      sJ = function(JJ, ZJ, cJ) {
        let sJ;
        return {
          onCreate: JJ => {
            sJ = JJ
          },
          onPlayerAltAction: (JJ, ZJ, cJ, nJ, WJ, PJ) => {
            eJ.some((JJ => JJ[0] === ZJ && JJ[2] === nJ)) && sJ.openShop(JJ, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);