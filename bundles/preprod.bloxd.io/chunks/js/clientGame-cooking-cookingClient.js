export const id = 17;
export const ids = [17];
export const modules = {
  41926: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => oF
    });
    const HF = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      oF = function(FF, jF, pF) {
        let oF;
        return {
          onCreate: FF => {
            oF = FF
          },
          onPlayerAltAction: (FF, jF, pF, vF, WF, tF) => {
            HF.some((FF => FF[0] === jF && FF[2] === vF)) && oF.openShop(FF, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);