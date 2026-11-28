export const id = 9;
export const ids = [9];
export const modules = {
  40906: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => sJ
    });
    var eJ = cJ(39516);
    const sJ = function(JJ, ZJ, cJ) {
      let sJ;
      return {
        plugins: {
          placeAgainstBeds: (0, eJ.d)()
        },
        onCreate: JJ => {
          sJ = JJ
        },
        onPlayerAltAction: (JJ, ZJ, cJ, eJ, nJ, WJ) => {
          ((JJ, ZJ) => {
            if (!ZJ || "Mesh" !== sJ.getEntityType(ZJ)) return;
            const cJ = sJ.getEntityName(ZJ);
            "Upgrades" === cJ ? sJ.openShop(JJ, !1, "Upgrades") : "Items" === cJ && sJ.openShop(JJ, !1, "Recommended")
          })(JJ, WJ)
        }
      }
    }
  },
  39516: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ
    });
    var eJ = cJ(378),
      sJ = cJ(38413),
      nJ = cJ(5276);
    const WJ = ["Leaf Bed", "_Leaf Bed Head", ...eJ.Wc.flatMap((JJ => [`${JJ} Bed`, `_${JJ} Bed Head`, `${JJ} Strongbed`, `_${JJ} Strongbed Head`]))];

    function PJ() {
      let JJ;
      return {
        onCreate(ZJ) {
          JJ = ZJ
        },
        altVetoBlocks: WJ,
        onPlayerAttemptAltAction(ZJ, cJ, eJ, WJ, PJ, xJ) {
          var FJ;
          if ((0, sJ.d)(JJ.getMetaInfo(PJ).rootName) && !JJ.isEntityInteractable(xJ) && (0, nJ.d)(null === (FJ = JJ.EcJ(ZJ)) || void 0 === FJ ? void 0 : FJ.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38413: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return JJ.includes("Leaf Bed")
    }

    function sJ(JJ) {
      return / Bed(?: Head)?(?:\||$)/.test(JJ) && !eJ(JJ)
    }

    function nJ(JJ) {
      return JJ.includes(" Strongbed")
    }

    function WJ(JJ) {
      return eJ(JJ) || sJ(JJ) || nJ(JJ)
    }
    cJ.d(ZJ, {
      d: () => WJ,
      f: () => eJ,
      g: () => nJ,
      j: () => sJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);