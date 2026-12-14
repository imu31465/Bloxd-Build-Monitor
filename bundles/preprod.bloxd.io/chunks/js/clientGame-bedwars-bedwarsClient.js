export const id = 11;
export const ids = [11];
export const modules = {
  65331: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => zp
    });
    var Zp = gp(65335),
      Tp = gp(65339);
    const zp = function(pp, op, gp) {
      let zp;
      const Op = new Tp.b({
        wallet: !0,
        mapImageDir: "bedwars",
        boardTitleKey: `mode_${null!==gp&&void 0!==gp?gp:"4v4v4v4"}`,
        noTierLossKey: "nothingLost",
        matchEvents: !1
      });
      return {
        plugins: {
          placeAgainstBeds: (0, Zp.c)()
        },
        onCreate: pp => {
          zp = pp, Op.open(zp)
        },
        onClose: () => {
          Op.close()
        },
        onReceivedMessageFromServer: (pp, op) => {
          Op.yl(pp, op)
        },
        onPlayerAltAction: (pp, op, gp, Zp, Tp, Op) => {
          ((pp, op) => {
            if (!op || "Mesh" !== zp.getEntityType(op)) return;
            const gp = zp.getEntityName(op);
            "Upgrades" === gp ? zp.openShop(pp, !1, "Upgrades") : "Items" === gp && zp.openShop(pp, !1, "Recommended")
          })(pp, Op)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);