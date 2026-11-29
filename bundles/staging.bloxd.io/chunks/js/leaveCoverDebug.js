export const id = 46;
export const ids = [46];
export const modules = {
  5450: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      LEAVE_POINTER_MARGIN_PX: () => AX,
      RECHECK_MS: () => nX,
      iframeHost: () => cX,
      isNear: () => NX,
      leaveCoverLine: () => hX,
      overlaps: () => GX,
      resetLeaveCoverDebugForTest: () => QX,
      startLeaveCoverDebug: () => uX,
      startLeaveCoverProbe: () => TX,
      whereIs: () => dX
    });
    var fX = CX(5453),
      aX = CX(3947);
    const nX = 2e3,
      AX = 32,
      oX = 80,
      iX = ".EverythingMenuBannerDiv";

    function LX(XX) {
      const RX = XX.trim().replace(/[\s=]+/g, ".").slice(0, oX);
      return "" === RX ? "-" : RX
    }

    function cX(XX, RX) {
      const CX = XX.getAttribute("src");
      if (null === CX || "" === CX.trim()) return "none";
      try {
        const XX = new URL(CX, RX);
        return "http:" === XX.protocol || "https:" === XX.protocol ? XX.hostname : XX.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function dX(XX, RX) {
      return null !== XX.closest(iX) ? "banner" : null !== RX && RX.contains(XX) ? "app" : "body"
    }

    function hX(XX, RX, CX, fX) {
      var aX, nX, AX, oX;
      if (null === XX || XX === RX || RX.contains(XX)) return null;
      const iX = null === (aX = XX.ownerDocument.defaultView) || void 0 === aX ? void 0 : aX.getComputedStyle(XX),
        hX = XX.getBoundingClientRect();
      return `leave covered ${[["trigger",fX],["where",dX(XX,CX)],["tag",XX.tagName.toLowerCase()],["id",LX(XX.id)],["class",LX(null!==(nX=XX.getAttribute("class"))&&void 0!==nX?nX:"")],["z",LX(null!==(AX=null===iX||void 0===iX?void 0:iX.zIndex)&&void 0!==AX?AX:"")],["position",LX(null!==(oX=null===iX||void 0===iX?void 0:iX.position)&&void 0!==oX?oX:"")],["size",`${Math.round(hX.width)}x${Math.round(hX.height)}`],["iframe","IFRAME"===XX.tagName?LX(cX(XX,XX.ownerDocument.baseURI)):"-"]].map((XX=>{let[RX,CX]=XX;return`${RX}=${CX}`})).join(" ")}`
    }

    function PX(XX) {
      const RX = XX.getBoundingClientRect();
      return 0 === RX.width || 0 === RX.height ? null : {
        x: RX.left + RX.width / 2,
        y: RX.top + RX.height / 2
      }
    }

    function GX(XX, RX) {
      const CX = XX.getBoundingClientRect(),
        fX = RX.getBoundingClientRect();
      return Math.max(CX.left, fX.left) < Math.min(CX.right, fX.right) && Math.max(CX.top, fX.top) < Math.min(CX.bottom, fX.bottom)
    }

    function NX(XX, RX, CX, fX) {
      const aX = XX.getBoundingClientRect();
      return RX >= aX.left - fX && RX <= aX.right + fX && CX >= aX.top - fX && CX <= aX.bottom + fX
    }

    function eX(XX) {
      (0, aX.n)("leavecover", XX)
    }
    const bX = new Set;

    function QX() {
      bX.clear()
    }

    function TX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eX;
      const CX = XX.ownerDocument,
        fX = CX.defaultView;
      if (null === fX) return () => {};
      const aX = (XX, CX) => {
          null === XX || bX.has(CX) || (bX.add(CX), RX(XX))
        },
        oX = RX => {
          const fX = XX.isConnected ? PX(XX) : null;
          if (null === fX) return;
          const nX = CX.elementFromPoint(fX.x, fX.y);
          if (null !== nX) {
            const fX = CX.getElementById("root");
            aX(hX(nX, XX, fX, RX), dX(nX, fX))
          }
        };
      let iX = null;
      const LX = XX => {
        iX = {
          x: XX.clientX,
          y: XX.clientY
        }
      };
      let cX = null;
      const QX = () => {
          cX = setTimeout((() => {
            cX = null;
            const RX = CX.activeElement;
            if ("IFRAME" !== (null === RX || void 0 === RX ? void 0 : RX.tagName) || !XX.isConnected) return;
            const fX = PX(XX),
              nX = null !== fX && NX(RX, fX.x, fX.y, 0),
              oX = iX,
              LX = null !== oX && NX(XX, oX.x, oX.y, AX);
            if (GX(RX, XX) && (nX || LX)) {
              const fX = CX.getElementById("root");
              aX(hX(RX, XX, fX, "blurIframe"), dX(RX, fX))
            }
          }), 0)
        },
        TX = fX.requestAnimationFrame((() => {
          oX("open")
        })),
        uX = setTimeout((() => {
          oX("recheck")
        }), nX);
      return fX.addEventListener("pointermove", LX, {
        capture: !0,
        passive: !0
      }), fX.addEventListener("pointerdown", LX, {
        capture: !0,
        passive: !0
      }), fX.addEventListener("blur", QX), () => {
        fX.cancelAnimationFrame(TX), clearTimeout(uX), null !== cX && clearTimeout(cX), fX.removeEventListener("pointermove", LX, {
          capture: !0
        }), fX.removeEventListener("pointerdown", LX, {
          capture: !0
        }), fX.removeEventListener("blur", QX)
      }
    }

    function uX() {
      (0, fX.i)(TX)
    }
  },
  5453: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      e: () => nX,
      i: () => aX
    });
    let fX = null;

    function aX(XX) {
      fX = XX
    }

    function nX() {
      return fX
    }

    function AX(XX) {
      return "bloxd" === XX.site && !XX.isMobileApp && !XX.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);