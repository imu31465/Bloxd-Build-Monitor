export const id = 17;
export const ids = [17];
export const modules = {
  65797: (YY, QY, bY) => {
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
          qY && "Mesh" === lY.getEntityType(qY) && "Quartermaster" === lY.getEntityName(qY) && lY.openShop(YY, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);