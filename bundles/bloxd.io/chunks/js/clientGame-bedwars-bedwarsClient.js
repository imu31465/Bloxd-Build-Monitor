export const id = 11;
export const ids = [11];
export const modules = {
  65178: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => zO
    });
    var kO = EO(65185),
      LO = EO(65188);
    const zO = function(OO, yO, EO) {
      let zO;
      const nO = new LO.e({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==EO&&void 0!==EO?EO:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, kO.c)()
        },
        onCreate: OO => {
          zO = OO, nO.open(zO)
        },
        onClose: () => {
          nO.close()
        },
        onReceivedMessageFromServer: (OO, yO) => {
          nO.Th(OO, yO)
        },
        onPlayerAltAction: (OO, yO, EO, kO, LO, nO) => {
          ((OO, yO) => {
            if (!yO || "Mesh" !== zO.getEntityType(yO)) return;
            const EO = zO.getEntityName(yO);
            "Upgrades" === EO ? zO.openShop(OO, !1, "Upgrades") : "Items" === EO && zO.openShop(OO, !1, "Recommended")
          })(OO, nO)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);