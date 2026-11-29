export const id = 9;
export const ids = [9];
export const modules = {
  40917: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => aX
    });
    var fX = CX(39558);
    const aX = function(XX, RX, CX) {
      let aX;
      return {
        plugins: {
          placeAgainstBeds: (0, fX.b)()
        },
        onCreate: XX => {
          aX = XX
        },
        onPlayerAltAction: (XX, RX, CX, fX, nX, AX) => {
          ((XX, RX) => {
            if (!RX || "Mesh" !== aX.getEntityType(RX)) return;
            const CX = aX.getEntityName(RX);
            "Upgrades" === CX ? aX.openShop(XX, !1, "Upgrades") : "Items" === CX && aX.openShop(XX, !1, "Recommended")
          })(XX, AX)
        }
      }
    }
  },
  39558: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(395),
      aX = CX(38396),
      nX = CX(5164);
    const AX = ["Leaf Bed", "_Leaf Bed Head", ...fX.ed.flatMap((XX => [`${XX} Bed`, `_${XX} Bed Head`, `${XX} Strongbed`, `_${XX} Strongbed Head`]))];

    function oX() {
      let XX;
      return {
        onCreate(RX) {
          XX = RX
        },
        altVetoBlocks: AX,
        onPlayerAttemptAltAction(RX, CX, fX, AX, oX, iX) {
          var LX;
          if ((0, aX.e)(XX.getMetaInfo(oX).rootName) && !XX.isEntityInteractable(iX) && (0, nX.h)(null === (LX = XX.ACX(RX)) || void 0 === LX ? void 0 : LX.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38396: (XX, RX, CX) => {
    function fX(XX) {
      return XX.includes("Leaf Bed")
    }

    function aX(XX) {
      return / Bed(?: Head)?(?:\||$)/.test(XX) && !fX(XX)
    }

    function nX(XX) {
      return XX.includes(" Strongbed")
    }

    function AX(XX) {
      return fX(XX) || aX(XX) || nX(XX)
    }
    CX.d(RX, {
      e: () => AX,
      g: () => fX,
      h: () => nX,
      j: () => aX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);