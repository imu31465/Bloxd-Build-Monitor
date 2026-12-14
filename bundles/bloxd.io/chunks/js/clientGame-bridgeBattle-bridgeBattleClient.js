export const id = 12;
export const ids = [12];
export const modules = {
  65712: (YY, QY, bY) => {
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
          qY && "Mesh" === lY.getEntityType(qY) && ("Permanent Upgrades" === lY.getEntityName(qY) ? lY.openShop(YY, !1, "Upgrades") : "Items" === lY.getEntityName(qY) ? lY.openShop(YY, !1, "Items") : "Prestige" === lY.getEntityName(qY) && lY.openShop(YY, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);