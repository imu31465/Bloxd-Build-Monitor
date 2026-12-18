export const id = 11;
export const ids = [11];
export const modules = {
  65884: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => ye
    });
    var Me = Ne(65889),
      qe = Ne(65892);
    const ye = function(ee, Pe, Ne) {
      let ye;
      const Ye = new qe.c({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==Ne&&void 0!==Ne?Ne:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, Me.c)()
        },
        onCreate: ee => {
          ye = ee, Ye.open(ye)
        },
        onClose: () => {
          Ye.close()
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          Ye.qR(ee, Pe)
        },
        onPlayerAltAction: (ee, Pe, Ne, Me, qe, Ye) => {
          ((ee, Pe) => {
            if (!Pe || "Mesh" !== ye.getEntityType(Pe)) return;
            const Ne = ye.getEntityName(Pe);
            "Upgrades" === Ne ? ye.openShop(ee, !1, "Upgrades") : "Items" === Ne && ye.openShop(ee, !1, "Recommended")
          })(ee, Ye)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);