export const id = 11;
export const ids = [11];
export const modules = {
  64123: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => rT
    });
    var dT = NT(64126),
      yT = NT(64133);
    const rT = function(TT, wT, NT) {
      let rT;
      const xT = new yT.b({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==NT&&void 0!==NT?NT:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, dT.d)()
        },
        onCreate: TT => {
          rT = TT, xT.open(rT)
        },
        onClose: () => {
          xT.close()
        },
        onReceivedMessageFromServer: (TT, wT) => {
          xT.Qh(TT, wT)
        },
        onPlayerAltAction: (TT, wT, NT, dT, yT, xT) => {
          ((TT, wT) => {
            if (!wT || "Mesh" !== rT.getEntityType(wT)) return;
            const NT = rT.getEntityName(wT);
            "Upgrades" === NT ? rT.openShop(TT, !1, "Upgrades") : "Items" === NT && rT.openShop(TT, !1, "Recommended")
          })(TT, xT)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);