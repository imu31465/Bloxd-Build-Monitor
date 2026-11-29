export const id = 14;
export const ids = [14];
export const modules = {
  40946: (XX, RX, CX) => {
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
          AX && "Mesh" === fX.getEntityType(AX) && "Quartermaster" === fX.getEntityName(AX) && fX.openShop(XX, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);