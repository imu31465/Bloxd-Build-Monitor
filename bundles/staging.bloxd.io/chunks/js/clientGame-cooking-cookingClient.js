export const id = 16;
export const ids = [16];
export const modules = {
  41088: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => aX
    });
    const fX = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      aX = function(XX, RX, CX) {
        let aX;
        return {
          onCreate: XX => {
            aX = XX
          },
          onPlayerAltAction: (XX, RX, CX, nX, AX, oX) => {
            fX.some((XX => XX[0] === RX && XX[2] === nX)) && aX.openShop(XX, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);