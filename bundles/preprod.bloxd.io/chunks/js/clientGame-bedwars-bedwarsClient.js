export const id = 11;
export const ids = [11];
export const modules = {
  66789: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => mI
    });
    var pI = iI(66792),
      rI = iI(66800);
    const mI = function(II, JI, iI) {
      let mI;
      const EI = new rI.c({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==iI&&void 0!==iI?iI:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, pI.d)()
        },
        onCreate: II => {
          mI = II, EI.open(mI)
        },
        onClose: () => {
          EI.close()
        },
        onReceivedMessageFromServer: (II, JI) => {
          EI.jx(II, JI)
        },
        onPlayerAltAction: (II, JI, iI, pI, rI, EI) => {
          ((II, JI) => {
            if (!JI || "Mesh" !== mI.getEntityType(JI)) return;
            const iI = mI.getEntityName(JI);
            "Upgrades" === iI ? mI.openShop(II, !1, "Upgrades") : "Items" === iI && mI.openShop(II, !1, "Recommended")
          })(II, EI)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);