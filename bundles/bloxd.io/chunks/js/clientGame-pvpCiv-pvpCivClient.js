export const id = 30;
export const ids = [30];
export const modules = {
  66193: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => lY
    });
    const lY = function(YY, QY, bY) {
      let lY;
      return {
        onCreate: YY => {
          lY = YY
        },
        onPlayerAltAction: (YY, QY, bY, HY, vY, qY) => {
          null !== qY && "Mesh" === lY.getEntityType(qY) && "Weaponmaster" === lY.getEntityName(qY) && lY.openShop(YY, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);