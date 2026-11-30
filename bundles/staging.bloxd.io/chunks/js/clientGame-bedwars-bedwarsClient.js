export const id = 9;
export const ids = [9];
export const modules = {
  41333: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => ws
    });
    var Ts = fs(40048);
    const ws = function(ss, Qs, fs) {
      let ws;
      return {
        plugins: {
          placeAgainstBeds: (0, Ts.c)()
        },
        onCreate: ss => {
          ws = ss
        },
        onPlayerAltAction: (ss, Qs, fs, Ts, Ds, Ks) => {
          ((ss, Qs) => {
            if (!Qs || "Mesh" !== ws.getEntityType(Qs)) return;
            const fs = ws.getEntityName(Qs);
            "Upgrades" === fs ? ws.openShop(ss, !1, "Upgrades") : "Items" === fs && ws.openShop(ss, !1, "Recommended")
          })(ss, Ks)
        }
      }
    }
  },
  40048: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(351),
      ws = fs(38911),
      Ds = fs(5520);
    const Ks = ["Leaf Bed", "_Leaf Bed Head", ...Ts.Zc.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function ls() {
      let ss;
      return {
        onCreate(Qs) {
          ss = Qs
        },
        altVetoBlocks: Ks,
        onPlayerAttemptAltAction(Qs, fs, Ts, Ks, ls, Fs) {
          var vs;
          if ((0, ws.e)(ss.getMetaInfo(ls).rootName) && !ss.isEntityInteractable(Fs) && (0, Ds.d)(null === (vs = ss.WTs(Qs)) || void 0 === vs ? void 0 : vs.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38911: (ss, Qs, fs) => {
    function Ts(ss) {
      return ss.includes("Leaf Bed")
    }

    function ws(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ts(ss)
    }

    function Ds(ss) {
      return ss.includes(" Strongbed")
    }

    function Ks(ss) {
      return Ts(ss) || ws(ss) || Ds(ss)
    }
    fs.d(Qs, {
      e: () => Ks,
      h: () => Ts,
      l: () => Ds,
      m: () => ws
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);