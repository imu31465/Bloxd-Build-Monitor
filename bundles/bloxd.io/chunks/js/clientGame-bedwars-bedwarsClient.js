export const id = 11;
export const ids = [11];
export const modules = {
  66424: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => OU
    });
    var nU = eU(66432),
      FU = eU(66434);
    const OU = function(UU, jU, eU) {
      let OU;
      const pU = new FU.d({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==eU&&void 0!==eU?eU:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, nU.d)()
        },
        onCreate: UU => {
          OU = UU, pU.open(OU)
        },
        onClose: () => {
          pU.close()
        },
        onReceivedMessageFromServer: (UU, jU) => {
          pU.Gu(UU, jU)
        },
        onPlayerAltAction: (UU, jU, eU, nU, FU, pU) => {
          ((UU, jU) => {
            if (!jU || "Mesh" !== OU.getEntityType(jU)) return;
            const eU = OU.getEntityName(jU);
            "Upgrades" === eU ? OU.openShop(UU, !1, "Upgrades") : "Items" === eU && OU.openShop(UU, !1, "Recommended")
          })(UU, pU)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);