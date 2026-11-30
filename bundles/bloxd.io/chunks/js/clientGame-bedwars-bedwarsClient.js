export const id = 9;
export const ids = [9];
export const modules = {
  41394: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => aC
    });
    var oC = lC(40117);
    const aC = function(CC, DC, lC) {
      let aC;
      return {
        plugins: {
          placeAgainstBeds: (0, oC.d)()
        },
        onCreate: CC => {
          aC = CC
        },
        onPlayerAltAction: (CC, DC, lC, oC, PC, AC) => {
          ((CC, DC) => {
            if (!DC || "Mesh" !== aC.getEntityType(DC)) return;
            const lC = aC.getEntityName(DC);
            "Upgrades" === lC ? aC.openShop(CC, !1, "Upgrades") : "Items" === lC && aC.openShop(CC, !1, "Recommended")
          })(CC, AC)
        }
      }
    }
  },
  40117: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC
    });
    var oC = lC(382),
      aC = lC(38996),
      PC = lC(5525);
    const AC = ["Leaf Bed", "_Leaf Bed Head", ...oC.Tc.flatMap((CC => [`${CC} Bed`, `_${CC} Bed Head`, `${CC} Strongbed`, `_${CC} Strongbed Head`]))];

    function KC() {
      let CC;
      return {
        onCreate(DC) {
          CC = DC
        },
        altVetoBlocks: AC,
        onPlayerAttemptAltAction(DC, lC, oC, AC, KC, LC) {
          var vC;
          if ((0, aC.c)(CC.getMetaInfo(KC).rootName) && !CC.isEntityInteractable(LC) && (0, PC.e)(null === (vC = CC.joC(DC)) || void 0 === vC ? void 0 : vC.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38996: (CC, DC, lC) => {
    function oC(CC) {
      return CC.includes("Leaf Bed")
    }

    function aC(CC) {
      return / Bed(?: Head)?(?:\||$)/.test(CC) && !oC(CC)
    }

    function PC(CC) {
      return CC.includes(" Strongbed")
    }

    function AC(CC) {
      return oC(CC) || aC(CC) || PC(CC)
    }
    lC.d(DC, {
      c: () => AC,
      f: () => oC,
      g: () => PC,
      k: () => aC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);