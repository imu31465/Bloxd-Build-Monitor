export const id = 11;
export const ids = [11];
export const modules = {
  66272: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => uw
    });
    var Fw = Uw(66281),
      Dw = Uw(66290);
    const uw = function(ww, Pw, Uw) {
      let uw;
      const jw = new Dw.b({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==Uw&&void 0!==Uw?Uw:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, Fw.b)()
        },
        onCreate: ww => {
          uw = ww, jw.open(uw)
        },
        onClose: () => {
          jw.close()
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          jw.Gt(ww, Pw)
        },
        onPlayerAltAction: (ww, Pw, Uw, Fw, Dw, jw) => {
          ((ww, Pw) => {
            if (!Pw || "Mesh" !== uw.getEntityType(Pw)) return;
            const Uw = uw.getEntityName(Pw);
            "Upgrades" === Uw ? uw.openShop(ww, !1, "Upgrades") : "Items" === Uw && uw.openShop(ww, !1, "Recommended")
          })(ww, jw)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);