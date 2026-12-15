export const id = 19;
export const ids = [19];
export const modules = {
  65519: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => LO
    });
    const kO = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      LO = function(OO, yO, EO) {
        let LO;
        return {
          onCreate: OO => {
            LO = OO
          },
          onPlayerAltAction: (OO, yO, EO, zO, nO, dO) => {
            kO.some((OO => OO[0] === yO && OO[2] === zO)) && LO.openShop(OO, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);