export const id = 9;
export const ids = [9];
export const modules = {
  40762: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => qt
    });
    var dt = bt(39546);
    const qt = function(tt, jt, bt) {
      let qt;
      return {
        plugins: {
          placeAgainstBeds: (0, dt.c)()
        },
        onCreate: tt => {
          qt = tt
        },
        onPlayerAltAction: (tt, jt, bt, dt, Kt, Wt) => {
          ((tt, jt) => {
            if (!jt || "Mesh" !== qt.getEntityType(jt)) return;
            const bt = qt.getEntityName(jt);
            "Upgrades" === bt ? qt.openShop(tt, !1, "Upgrades") : "Items" === bt && qt.openShop(tt, !1, "Recommended")
          })(tt, Wt)
        }
      }
    }
  },
  39546: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt
    });
    var dt = bt(348),
      qt = bt(38399),
      Kt = bt(5230);
    const Wt = ["Leaf Bed", "_Leaf Bed Head", ...dt.Qc.flatMap((tt => [`${tt} Bed`, `_${tt} Bed Head`, `${tt} Strongbed`, `_${tt} Strongbed Head`]))];

    function Dt() {
      let tt;
      return {
        onCreate(jt) {
          tt = jt
        },
        altVetoBlocks: Wt,
        onPlayerAttemptAltAction(jt, bt, dt, Wt, Dt, Qt) {
          var Ct;
          if ((0, qt.e)(tt.getMetaInfo(Dt).rootName) && !tt.isEntityInteractable(Qt) && (0, Kt.e)(null === (Ct = tt.Ndt(jt)) || void 0 === Ct ? void 0 : Ct.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38399: (tt, jt, bt) => {
    function dt(tt) {
      return tt.includes("Leaf Bed")
    }

    function qt(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !dt(tt)
    }

    function Kt(tt) {
      return tt.includes(" Strongbed")
    }

    function Wt(tt) {
      return dt(tt) || qt(tt) || Kt(tt)
    }
    bt.d(jt, {
      e: () => Wt,
      h: () => dt,
      k: () => Kt,
      o: () => qt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);