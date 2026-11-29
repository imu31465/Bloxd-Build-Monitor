export const id = 30;
export const ids = [30];
export const modules = {
  41314: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => fX
    });
    const fX = function() {
      let XX;
      return {
        onCreate: RX => {
          XX = RX
        },
        onPlayerAltAction: (RX, CX, fX, aX, nX, AX) => {
          if (!AX || "Mesh" !== XX.getEntityType(AX)) return;
          const oX = XX.getEntityName(AX);
          "Perks" === oX ? XX.openShop(RX, !1, "Perks") : "Returning Bonus" === oX && XX.openShop(RX, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);