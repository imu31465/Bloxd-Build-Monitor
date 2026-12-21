export const id = 11;
export const ids = [11];
export const modules = {
  66198: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Qk
    });
    var rk = jk(66203),
      Yk = jk(66210);
    const Qk = function(kk, Rk, jk) {
      let Qk;
      const wk = new Yk.d({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==jk&&void 0!==jk?jk:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, rk.d)()
        },
        onCreate: kk => {
          Qk = kk, wk.open(Qk)
        },
        onClose: () => {
          wk.close()
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          wk.xA(kk, Rk)
        },
        onPlayerAltAction: (kk, Rk, jk, rk, Yk, wk) => {
          ((kk, Rk) => {
            if (!Rk || "Mesh" !== Qk.getEntityType(Rk)) return;
            const jk = Qk.getEntityName(Rk);
            "Upgrades" === jk ? Qk.openShop(kk, !1, "Upgrades") : "Items" === jk && Qk.openShop(kk, !1, "Recommended")
          })(kk, wk)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);