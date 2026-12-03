export const id = 50;
export const ids = [50];
export const modules = {
  6304: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      LEAVE_POINTER_MARGIN_PX: () => eI,
      RECHECK_MS: () => TI,
      iframeHost: () => lI,
      isNear: () => qI,
      leaveCoverLine: () => cI,
      overlaps: () => JI,
      resetLeaveCoverDebugForTest: () => EI,
      startLeaveCoverDebug: () => bI,
      startLeaveCoverProbe: () => kI,
      whereIs: () => AI
    });
    var WI = sI(6307),
      QI = sI(4371);
    const TI = 2e3,
      eI = 32,
      gI = 80,
      MI = ".EverythingMenuBannerDiv";

    function OI(II) {
      const RI = II.trim().replace(/[\s=]+/g, ".").slice(0, gI);
      return "" === RI ? "-" : RI
    }

    function lI(II, RI) {
      const sI = II.getAttribute("src");
      if (null === sI || "" === sI.trim()) return "none";
      try {
        const II = new URL(sI, RI);
        return "http:" === II.protocol || "https:" === II.protocol ? II.hostname : II.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function AI(II, RI) {
      return null !== II.closest(MI) ? "banner" : null !== RI && RI.contains(II) ? "app" : "body"
    }

    function cI(II, RI, sI, WI) {
      var QI, TI, eI, gI;
      if (null === II || II === RI || RI.contains(II)) return null;
      const MI = null === (QI = II.ownerDocument.defaultView) || void 0 === QI ? void 0 : QI.getComputedStyle(II),
        cI = II.getBoundingClientRect();
      return `leave covered ${[["trigger",WI],["where",AI(II,sI)],["tag",II.tagName.toLowerCase()],["id",OI(II.id)],["class",OI(null!==(TI=II.getAttribute("class"))&&void 0!==TI?TI:"")],["z",OI(null!==(eI=null===MI||void 0===MI?void 0:MI.zIndex)&&void 0!==eI?eI:"")],["position",OI(null!==(gI=null===MI||void 0===MI?void 0:MI.position)&&void 0!==gI?gI:"")],["size",`${Math.round(cI.width)}x${Math.round(cI.height)}`],["iframe","IFRAME"===II.tagName?OI(lI(II,II.ownerDocument.baseURI)):"-"]].map((II=>{let[RI,sI]=II;return`${RI}=${sI}`})).join(" ")}`
    }

    function zI(II) {
      const RI = II.getBoundingClientRect();
      return 0 === RI.width || 0 === RI.height ? null : {
        x: RI.left + RI.width / 2,
        y: RI.top + RI.height / 2
      }
    }

    function JI(II, RI) {
      const sI = II.getBoundingClientRect(),
        WI = RI.getBoundingClientRect();
      return Math.max(sI.left, WI.left) < Math.min(sI.right, WI.right) && Math.max(sI.top, WI.top) < Math.min(sI.bottom, WI.bottom)
    }

    function qI(II, RI, sI, WI) {
      const QI = II.getBoundingClientRect();
      return RI >= QI.left - WI && RI <= QI.right + WI && sI >= QI.top - WI && sI <= QI.bottom + WI
    }

    function XI(II) {
      (0, QI.o)("leavecover", II)
    }
    const wI = new Set;

    function EI() {
      wI.clear()
    }

    function kI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI;
      const sI = II.ownerDocument,
        WI = sI.defaultView;
      if (null === WI) return () => {};
      const QI = (II, sI) => {
          null === II || wI.has(sI) || (wI.add(sI), RI(II))
        },
        gI = RI => {
          const WI = II.isConnected ? zI(II) : null;
          if (null === WI) return;
          const TI = sI.elementFromPoint(WI.x, WI.y);
          if (null !== TI) {
            const WI = sI.getElementById("root");
            QI(cI(TI, II, WI, RI), AI(TI, WI))
          }
        };
      let MI = null;
      const OI = II => {
        MI = {
          x: II.clientX,
          y: II.clientY
        }
      };
      let lI = null;
      const EI = () => {
          lI = setTimeout((() => {
            lI = null;
            const RI = sI.activeElement;
            if ("IFRAME" !== (null === RI || void 0 === RI ? void 0 : RI.tagName) || !II.isConnected) return;
            const WI = zI(II),
              TI = null !== WI && qI(RI, WI.x, WI.y, 0),
              gI = MI,
              OI = null !== gI && qI(II, gI.x, gI.y, eI);
            if (JI(RI, II) && (TI || OI)) {
              const WI = sI.getElementById("root");
              QI(cI(RI, II, WI, "blurIframe"), AI(RI, WI))
            }
          }), 0)
        },
        kI = WI.requestAnimationFrame((() => {
          gI("open")
        })),
        bI = setTimeout((() => {
          gI("recheck")
        }), TI);
      return WI.addEventListener("pointermove", OI, {
        capture: !0,
        passive: !0
      }), WI.addEventListener("pointerdown", OI, {
        capture: !0,
        passive: !0
      }), WI.addEventListener("blur", EI), () => {
        WI.cancelAnimationFrame(kI), clearTimeout(bI), null !== lI && clearTimeout(lI), WI.removeEventListener("pointermove", OI, {
          capture: !0
        }), WI.removeEventListener("pointerdown", OI, {
          capture: !0
        }), WI.removeEventListener("blur", EI)
      }
    }

    function bI() {
      (0, WI.h)(kI)
    }
  },
  6307: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      e: () => TI,
      h: () => QI
    });
    let WI = null;

    function QI(II) {
      WI = II
    }

    function TI() {
      return WI
    }

    function eI(II) {
      return "bloxd" === II.site && !II.isMobileApp && !II.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);