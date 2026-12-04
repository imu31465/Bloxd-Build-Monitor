export const id = 18;
export const ids = [18];
export const modules = {
  42539: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => sF
    });
    const KF = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      sF = function(FF, cF, IF) {
        let sF;
        return {
          onCreate: FF => {
            sF = FF
          },
          onPlayerAltAction: (FF, cF, IF, AF, uF, iF) => {
            KF.some((FF => FF[0] === cF && FF[2] === AF)) && sF.openShop(FF, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);