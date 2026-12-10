export const id = 11;
export const ids = [11];
export const modules = {
  43710: (NN, nN, eN) => {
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
          uN && "Mesh" === tN.getEntityType(uN) && ("Permanent Upgrades" === tN.getEntityName(uN) ? tN.openShop(NN, !1, "Upgrades") : "Items" === tN.getEntityName(uN) ? tN.openShop(NN, !1, "Items") : "Prestige" === tN.getEntityName(uN) && tN.openShop(NN, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);