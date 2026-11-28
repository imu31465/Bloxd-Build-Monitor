export const id = 46;
export const ids = [46];
export const modules = {
  5570: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      LEAVE_POINTER_MARGIN_PX: () => WJ,
      RECHECK_MS: () => nJ,
      iframeHost: () => iJ,
      isNear: () => tJ,
      leaveCoverLine: () => SJ,
      overlaps: () => CJ,
      resetLeaveCoverDebugForTest: () => qJ,
      startLeaveCoverDebug: () => IJ,
      startLeaveCoverProbe: () => jJ,
      whereIs: () => hJ
    });
    var eJ = cJ(5576),
      sJ = cJ(4010);
    const nJ = 2e3,
      WJ = 32,
      PJ = 80,
      xJ = ".EverythingMenuBannerDiv";

    function FJ(JJ) {
      const ZJ = JJ.trim().replace(/[\s=]+/g, ".").slice(0, PJ);
      return "" === ZJ ? "-" : ZJ
    }

    function iJ(JJ, ZJ) {
      const cJ = JJ.getAttribute("src");
      if (null === cJ || "" === cJ.trim()) return "none";
      try {
        const JJ = new URL(cJ, ZJ);
        return "http:" === JJ.protocol || "https:" === JJ.protocol ? JJ.hostname : JJ.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function hJ(JJ, ZJ) {
      return null !== JJ.closest(xJ) ? "banner" : null !== ZJ && ZJ.contains(JJ) ? "app" : "body"
    }

    function SJ(JJ, ZJ, cJ, eJ) {
      var sJ, nJ, WJ, PJ;
      if (null === JJ || JJ === ZJ || ZJ.contains(JJ)) return null;
      const xJ = null === (sJ = JJ.ownerDocument.defaultView) || void 0 === sJ ? void 0 : sJ.getComputedStyle(JJ),
        SJ = JJ.getBoundingClientRect();
      return `leave covered ${[["trigger",eJ],["where",hJ(JJ,cJ)],["tag",JJ.tagName.toLowerCase()],["id",FJ(JJ.id)],["class",FJ(null!==(nJ=JJ.getAttribute("class"))&&void 0!==nJ?nJ:"")],["z",FJ(null!==(WJ=null===xJ||void 0===xJ?void 0:xJ.zIndex)&&void 0!==WJ?WJ:"")],["position",FJ(null!==(PJ=null===xJ||void 0===xJ?void 0:xJ.position)&&void 0!==PJ?PJ:"")],["size",`${Math.round(SJ.width)}x${Math.round(SJ.height)}`],["iframe","IFRAME"===JJ.tagName?FJ(iJ(JJ,JJ.ownerDocument.baseURI)):"-"]].map((JJ=>{let[ZJ,cJ]=JJ;return`${ZJ}=${cJ}`})).join(" ")}`
    }

    function RJ(JJ) {
      const ZJ = JJ.getBoundingClientRect();
      return 0 === ZJ.width || 0 === ZJ.height ? null : {
        x: ZJ.left + ZJ.width / 2,
        y: ZJ.top + ZJ.height / 2
      }
    }

    function CJ(JJ, ZJ) {
      const cJ = JJ.getBoundingClientRect(),
        eJ = ZJ.getBoundingClientRect();
      return Math.max(cJ.left, eJ.left) < Math.min(cJ.right, eJ.right) && Math.max(cJ.top, eJ.top) < Math.min(cJ.bottom, eJ.bottom)
    }

    function tJ(JJ, ZJ, cJ, eJ) {
      const sJ = JJ.getBoundingClientRect();
      return ZJ >= sJ.left - eJ && ZJ <= sJ.right + eJ && cJ >= sJ.top - eJ && cJ <= sJ.bottom + eJ
    }

    function gJ(JJ) {
      (0, sJ.l)("leavecover", JJ)
    }
    const pJ = new Set;

    function qJ() {
      pJ.clear()
    }

    function jJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gJ;
      const cJ = JJ.ownerDocument,
        eJ = cJ.defaultView;
      if (null === eJ) return () => {};
      const sJ = (JJ, cJ) => {
          null === JJ || pJ.has(cJ) || (pJ.add(cJ), ZJ(JJ))
        },
        PJ = ZJ => {
          const eJ = JJ.isConnected ? RJ(JJ) : null;
          if (null === eJ) return;
          const nJ = cJ.elementFromPoint(eJ.x, eJ.y);
          if (null !== nJ) {
            const eJ = cJ.getElementById("root");
            sJ(SJ(nJ, JJ, eJ, ZJ), hJ(nJ, eJ))
          }
        };
      let xJ = null;
      const FJ = JJ => {
        xJ = {
          x: JJ.clientX,
          y: JJ.clientY
        }
      };
      let iJ = null;
      const qJ = () => {
          iJ = setTimeout((() => {
            iJ = null;
            const ZJ = cJ.activeElement;
            if ("IFRAME" !== (null === ZJ || void 0 === ZJ ? void 0 : ZJ.tagName) || !JJ.isConnected) return;
            const eJ = RJ(JJ),
              nJ = null !== eJ && tJ(ZJ, eJ.x, eJ.y, 0),
              PJ = xJ,
              FJ = null !== PJ && tJ(JJ, PJ.x, PJ.y, WJ);
            if (CJ(ZJ, JJ) && (nJ || FJ)) {
              const eJ = cJ.getElementById("root");
              sJ(SJ(ZJ, JJ, eJ, "blurIframe"), hJ(ZJ, eJ))
            }
          }), 0)
        },
        jJ = eJ.requestAnimationFrame((() => {
          PJ("open")
        })),
        IJ = setTimeout((() => {
          PJ("recheck")
        }), nJ);
      return eJ.addEventListener("pointermove", FJ, {
        capture: !0,
        passive: !0
      }), eJ.addEventListener("pointerdown", FJ, {
        capture: !0,
        passive: !0
      }), eJ.addEventListener("blur", qJ), () => {
        eJ.cancelAnimationFrame(jJ), clearTimeout(IJ), null !== iJ && clearTimeout(iJ), eJ.removeEventListener("pointermove", FJ, {
          capture: !0
        }), eJ.removeEventListener("pointerdown", FJ, {
          capture: !0
        }), eJ.removeEventListener("blur", qJ)
      }
    }

    function IJ() {
      (0, eJ.g)(jJ)
    }
  },
  5576: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      f: () => nJ,
      g: () => sJ
    });
    let eJ = null;

    function sJ(JJ) {
      eJ = JJ
    }

    function nJ() {
      return eJ
    }

    function WJ(JJ) {
      return "bloxd" === JJ.site && !JJ.isMobileApp && !JJ.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);