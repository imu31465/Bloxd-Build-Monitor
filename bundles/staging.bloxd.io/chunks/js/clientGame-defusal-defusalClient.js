export const id = 20;
export const ids = [20];
export const modules = {
  65957: (YY, QY, bY) => {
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
          qY && "Mesh" === lY.getEntityType(qY) && lY.openShop(YY, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);