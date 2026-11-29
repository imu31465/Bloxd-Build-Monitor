export const id = 27;
export const ids = [27];
export const modules = {
  41295: (XX, RX, CX) => {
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
          null !== AX && "Mesh" === fX.getEntityType(AX) && "Weaponmaster" === fX.getEntityName(AX) && fX.openShop(XX, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);