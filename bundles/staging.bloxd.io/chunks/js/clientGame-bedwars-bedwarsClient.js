export const id = 9;
export const ids = [9];
export const modules = {
  41650: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Kx
    });
    var rx = Ox(40388);
    const Kx = function(xx, Hx, Ox) {
      let Kx;
      return {
        plugins: {
          placeAgainstBeds: (0, rx.b)()
        },
        onCreate: xx => {
          Kx = xx
        },
        onPlayerAltAction: (xx, Hx, Ox, rx, hx, cx) => {
          ((xx, Hx) => {
            if (!Hx || "Mesh" !== Kx.getEntityType(Hx)) return;
            const Ox = Kx.getEntityName(Hx);
            "Upgrades" === Ox ? Kx.openShop(xx, !1, "Upgrades") : "Items" === Ox && Kx.openShop(xx, !1, "Recommended")
          })(xx, cx)
        }
      }
    }
  },
  40388: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx
    });
    var rx = Ox(409),
      Kx = Ox(39278),
      hx = Ox(5570);
    const cx = ["Leaf Bed", "_Leaf Bed Head", ...rx.Jc.flatMap((xx => [`${xx} Bed`, `_${xx} Bed Head`, `${xx} Strongbed`, `_${xx} Strongbed Head`]))];

    function Jx() {
      let xx;
      return {
        onCreate(Hx) {
          xx = Hx
        },
        altVetoBlocks: cx,
        onPlayerAttemptAltAction(Hx, Ox, rx, cx, Jx, tx) {
          var Sx;
          if ((0, Kx.c)(xx.getMetaInfo(Jx).rootName) && !xx.isEntityInteractable(tx) && (0, hx.e)(null === (Sx = xx.Vrx(Hx)) || void 0 === Sx ? void 0 : Sx.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  39278: (xx, Hx, Ox) => {
    function rx(xx) {
      return xx.includes("Leaf Bed")
    }

    function Kx(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !rx(xx)
    }

    function hx(xx) {
      return xx.includes(" Strongbed")
    }

    function cx(xx) {
      return rx(xx) || Kx(xx) || hx(xx)
    }
    Ox.d(Hx, {
      c: () => cx,
      d: () => rx,
      h: () => hx,
      i: () => Kx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);