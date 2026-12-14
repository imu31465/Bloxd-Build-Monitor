export const id = 11;
export const ids = [11];
export const modules = {
  65614: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => vY
    });
    var lY = bY(65618),
      HY = bY(65624);
    const vY = function(YY, QY, bY) {
      let vY;
      const qY = new HY.c({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==bY&&void 0!==bY?bY:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, lY.c)()
        },
        onCreate: YY => {
          vY = YY, qY.open(vY)
        },
        onClose: () => {
          qY.close()
        },
        onReceivedMessageFromServer: (YY, QY) => {
          qY.eZ(YY, QY)
        },
        onPlayerAltAction: (YY, QY, bY, lY, HY, qY) => {
          ((YY, QY) => {
            if (!QY || "Mesh" !== vY.getEntityType(QY)) return;
            const bY = vY.getEntityName(QY);
            "Upgrades" === bY ? vY.openShop(YY, !1, "Upgrades") : "Items" === bY && vY.openShop(YY, !1, "Recommended")
          })(YY, qY)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);