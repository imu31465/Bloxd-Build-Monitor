export const id = 29;
export const ids = [29];
export const modules = {
  44073: (NN, nN, eN) => {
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
          null !== uN && "Mesh" === tN.getEntityType(uN) && "Weaponmaster" === tN.getEntityName(uN) && tN.openShop(NN, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);