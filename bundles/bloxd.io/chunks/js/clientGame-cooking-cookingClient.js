export const id = 18;
export const ids = [18];
export const modules = {
  43862: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => ON
    });
    const tN = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      ON = function(NN, nN, eN) {
        let ON;
        return {
          onCreate: NN => {
            ON = NN
          },
          onPlayerAltAction: (NN, nN, eN, VN, uN, KN) => {
            tN.some((NN => NN[0] === nN && NN[2] === VN)) && ON.openShop(NN, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);