export const id = 16;
export const ids = [16];
export const modules = {
  43737: (NN, nN, eN) => {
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
          uN && "Mesh" === tN.getEntityType(uN) && "Quartermaster" === tN.getEntityName(uN) && tN.openShop(NN, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);