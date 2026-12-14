export const id = 33;
export const ids = [33];
export const modules = {
  66219: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => lY
    });
    const lY = function() {
      let YY;
      return {
        onCreate: QY => {
          YY = QY
        },
        onPlayerAltAction: (QY, bY, lY, HY, vY, qY) => {
          if (!qY || "Mesh" !== YY.getEntityType(qY)) return;
          const BY = YY.getEntityName(qY);
          "Perks" === BY ? YY.openShop(QY, !1, "Perks") : "Returning Bonus" === BY && YY.openShop(QY, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);