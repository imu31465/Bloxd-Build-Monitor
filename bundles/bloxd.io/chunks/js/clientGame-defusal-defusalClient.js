export const id = 19;
export const ids = [19];
export const modules = {
  43868: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => tN
    });
    const tN = function(NN, nN, eN) {
      let tN;
      return {
        onCreate: NN => {
          tN = NN
        },
        onPlayerAltAction: (NN, nN, eN, ON, VN, uN) => {
          uN && "Mesh" === tN.getEntityType(uN) && tN.openShop(NN, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);