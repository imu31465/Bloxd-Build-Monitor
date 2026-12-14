export const id = 19;
export const ids = [19];
export const modules = {
  65952: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => HY
    });
    const lY = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      HY = function(YY, QY, bY) {
        let HY;
        return {
          onCreate: YY => {
            HY = YY
          },
          onPlayerAltAction: (YY, QY, bY, vY, qY, BY) => {
            lY.some((YY => YY[0] === QY && YY[2] === vY)) && HY.openShop(YY, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);