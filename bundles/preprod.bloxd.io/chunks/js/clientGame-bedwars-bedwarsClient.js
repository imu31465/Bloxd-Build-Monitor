export const id = 10;
export const ids = [10];
export const modules = {
  66201: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Tk
    });
    var Xk = Ck(66209),
      Sk = Ck(66213);
    const Tk = function(kk, ek, Ck) {
      let Tk;
      const wk = new Sk.d({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==Ck&&void 0!==Ck?Ck:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, Xk.b)()
        },
        onCreate: kk => {
          Tk = kk, wk.open(Tk)
        },
        onClose: () => {
          wk.close()
        },
        onReceivedMessageFromServer: (kk, ek) => {
          wk.Rd(kk, ek)
        },
        onPlayerAltAction: (kk, ek, Ck, Xk, Sk, wk) => {
          ((kk, ek) => {
            if (!ek || "Mesh" !== Tk.getEntityType(ek)) return;
            const Ck = Tk.getEntityName(ek);
            "Upgrades" === Ck ? Tk.openShop(kk, !1, "Upgrades") : "Items" === Ck && Tk.openShop(kk, !1, "Recommended")
          })(kk, wk)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);