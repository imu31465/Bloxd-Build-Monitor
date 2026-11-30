export const id = 47;
export const ids = [47];
export const modules = {
  5815: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      LEAVE_POINTER_MARGIN_PX: () => AC,
      RECHECK_MS: () => PC,
      iframeHost: () => bC,
      isNear: () => rC,
      leaveCoverLine: () => hC,
      overlaps: () => QC,
      resetLeaveCoverDebugForTest: () => XC,
      startLeaveCoverDebug: () => EC,
      startLeaveCoverProbe: () => RC,
      whereIs: () => cC
    });
    var oC = lC(5817),
      aC = lC(4101);
    const PC = 2e3,
      AC = 32,
      KC = 80,
      LC = ".EverythingMenuBannerDiv";

    function vC(CC) {
      const DC = CC.trim().replace(/[\s=]+/g, ".").slice(0, KC);
      return "" === DC ? "-" : DC
    }

    function bC(CC, DC) {
      const lC = CC.getAttribute("src");
      if (null === lC || "" === lC.trim()) return "none";
      try {
        const CC = new URL(lC, DC);
        return "http:" === CC.protocol || "https:" === CC.protocol ? CC.hostname : CC.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function cC(CC, DC) {
      return null !== CC.closest(LC) ? "banner" : null !== DC && DC.contains(CC) ? "app" : "body"
    }

    function hC(CC, DC, lC, oC) {
      var aC, PC, AC, KC;
      if (null === CC || CC === DC || DC.contains(CC)) return null;
      const LC = null === (aC = CC.ownerDocument.defaultView) || void 0 === aC ? void 0 : aC.getComputedStyle(CC),
        hC = CC.getBoundingClientRect();
      return `leave covered ${[["trigger",oC],["where",cC(CC,lC)],["tag",CC.tagName.toLowerCase()],["id",vC(CC.id)],["class",vC(null!==(PC=CC.getAttribute("class"))&&void 0!==PC?PC:"")],["z",vC(null!==(AC=null===LC||void 0===LC?void 0:LC.zIndex)&&void 0!==AC?AC:"")],["position",vC(null!==(KC=null===LC||void 0===LC?void 0:LC.position)&&void 0!==KC?KC:"")],["size",`${Math.round(hC.width)}x${Math.round(hC.height)}`],["iframe","IFRAME"===CC.tagName?vC(bC(CC,CC.ownerDocument.baseURI)):"-"]].map((CC=>{let[DC,lC]=CC;return`${DC}=${lC}`})).join(" ")}`
    }

    function kC(CC) {
      const DC = CC.getBoundingClientRect();
      return 0 === DC.width || 0 === DC.height ? null : {
        x: DC.left + DC.width / 2,
        y: DC.top + DC.height / 2
      }
    }

    function QC(CC, DC) {
      const lC = CC.getBoundingClientRect(),
        oC = DC.getBoundingClientRect();
      return Math.max(lC.left, oC.left) < Math.min(lC.right, oC.right) && Math.max(lC.top, oC.top) < Math.min(lC.bottom, oC.bottom)
    }

    function rC(CC, DC, lC, oC) {
      const aC = CC.getBoundingClientRect();
      return DC >= aC.left - oC && DC <= aC.right + oC && lC >= aC.top - oC && lC <= aC.bottom + oC
    }

    function yC(CC) {
      (0, aC.m)("leavecover", CC)
    }
    const iC = new Set;

    function XC() {
      iC.clear()
    }

    function RC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yC;
      const lC = CC.ownerDocument,
        oC = lC.defaultView;
      if (null === oC) return () => {};
      const aC = (CC, lC) => {
          null === CC || iC.has(lC) || (iC.add(lC), DC(CC))
        },
        KC = DC => {
          const oC = CC.isConnected ? kC(CC) : null;
          if (null === oC) return;
          const PC = lC.elementFromPoint(oC.x, oC.y);
          if (null !== PC) {
            const oC = lC.getElementById("root");
            aC(hC(PC, CC, oC, DC), cC(PC, oC))
          }
        };
      let LC = null;
      const vC = CC => {
        LC = {
          x: CC.clientX,
          y: CC.clientY
        }
      };
      let bC = null;
      const XC = () => {
          bC = setTimeout((() => {
            bC = null;
            const DC = lC.activeElement;
            if ("IFRAME" !== (null === DC || void 0 === DC ? void 0 : DC.tagName) || !CC.isConnected) return;
            const oC = kC(CC),
              PC = null !== oC && rC(DC, oC.x, oC.y, 0),
              KC = LC,
              vC = null !== KC && rC(CC, KC.x, KC.y, AC);
            if (QC(DC, CC) && (PC || vC)) {
              const oC = lC.getElementById("root");
              aC(hC(DC, CC, oC, "blurIframe"), cC(DC, oC))
            }
          }), 0)
        },
        RC = oC.requestAnimationFrame((() => {
          KC("open")
        })),
        EC = setTimeout((() => {
          KC("recheck")
        }), PC);
      return oC.addEventListener("pointermove", vC, {
        capture: !0,
        passive: !0
      }), oC.addEventListener("pointerdown", vC, {
        capture: !0,
        passive: !0
      }), oC.addEventListener("blur", XC), () => {
        oC.cancelAnimationFrame(RC), clearTimeout(EC), null !== bC && clearTimeout(bC), oC.removeEventListener("pointermove", vC, {
          capture: !0
        }), oC.removeEventListener("pointerdown", vC, {
          capture: !0
        }), oC.removeEventListener("blur", XC)
      }
    }

    function EC() {
      (0, oC.g)(RC)
    }
  },
  5817: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      f: () => PC,
      g: () => aC
    });
    let oC = null;

    function aC(CC) {
      oC = CC
    }

    function PC() {
      return oC
    }

    function AC(CC) {
      return "bloxd" === CC.site && !CC.isMobileApp && !CC.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);