export const id = 32;
export const ids = [32];
export const modules = {
  44093: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => tN
    });
    const tN = function() {
      let NN;
      return {
        onCreate: nN => {
          NN = nN
        },
        onPlayerAltAction: (nN, eN, tN, ON, VN, uN) => {
          if (!uN || "Mesh" !== NN.getEntityType(uN)) return;
          const KN = NN.getEntityName(uN);
          "Perks" === KN ? NN.openShop(nN, !1, "Perks") : "Returning Bonus" === KN && NN.openShop(nN, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);