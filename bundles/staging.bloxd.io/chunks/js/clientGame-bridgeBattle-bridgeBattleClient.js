export const id = 10;
export const ids = [10];
export const modules = {
  40920: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => fX
    });
    const fX = function(XX, RX, CX) {
      let fX;
      return {
        onCreate: XX => {
          fX = XX
        },
        onPlayerAltAction: (XX, RX, CX, aX, nX, AX) => {
          AX && "Mesh" === fX.getEntityType(AX) && ("Permanent Upgrades" === fX.getEntityName(AX) ? fX.openShop(XX, !1, "Upgrades") : "Items" === fX.getEntityName(AX) ? fX.openShop(XX, !1, "Items") : "Prestige" === fX.getEntityName(AX) && fX.openShop(XX, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);