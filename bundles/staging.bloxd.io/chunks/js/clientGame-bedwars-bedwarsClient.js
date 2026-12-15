export const id = 11;
export const ids = [11];
export const modules = {
  66305: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => UD
    });
    var kD = FD(66312),
      sD = FD(66320);
    const UD = function(DD, JD, FD) {
      let UD;
      const xD = new sD.d({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==FD&&void 0!==FD?FD:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, kD.c)()
        },
        onCreate: DD => {
          UD = DD, xD.open(UD)
        },
        onClose: () => {
          xD.close()
        },
        onReceivedMessageFromServer: (DD, JD) => {
          xD.mj(DD, JD)
        },
        onPlayerAltAction: (DD, JD, FD, kD, sD, xD) => {
          ((DD, JD) => {
            if (!JD || "Mesh" !== UD.getEntityType(JD)) return;
            const FD = UD.getEntityName(JD);
            "Upgrades" === FD ? UD.openShop(DD, !1, "Upgrades") : "Items" === FD && UD.openShop(DD, !1, "Recommended")
          })(DD, xD)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);