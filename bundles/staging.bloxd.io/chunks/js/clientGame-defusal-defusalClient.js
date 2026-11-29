export const id = 17;
export const ids = [17];
export const modules = {
  41092: (XX, RX, CX) => {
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
          AX && "Mesh" === fX.getEntityType(AX) && fX.openShop(XX, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);