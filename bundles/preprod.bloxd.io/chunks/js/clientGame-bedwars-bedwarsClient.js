export const id = 11;
export const ids = [11];
export const modules = {
  66473: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => HO
    });
    var TO = MO(66479),
      SO = MO(66482);
    const HO = function(OO, DO, MO) {
      let HO;
      const IO = new SO.b({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==MO&&void 0!==MO?MO:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, TO.c)()
        },
        onCreate: OO => {
          HO = OO, IO.open(HO)
        },
        onClose: () => {
          IO.close()
        },
        onReceivedMessageFromServer: (OO, DO) => {
          IO.iL(OO, DO)
        },
        onPlayerAltAction: (OO, DO, MO, TO, SO, IO) => {
          ((OO, DO) => {
            if (!DO || "Mesh" !== HO.getEntityType(DO)) return;
            const MO = HO.getEntityName(DO);
            "Upgrades" === MO ? HO.openShop(OO, !1, "Upgrades") : "Items" === MO && HO.openShop(OO, !1, "Recommended")
          })(OO, IO)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);