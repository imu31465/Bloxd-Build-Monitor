export const id = 50;
export const ids = [50];
export const modules = {
  6302: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      LEAVE_POINTER_MARGIN_PX: () => pU,
      RECHECK_MS: () => gU,
      iframeHost: () => AU,
      isNear: () => LU,
      leaveCoverLine: () => WU,
      overlaps: () => xU,
      resetLeaveCoverDebugForTest: () => qU,
      startLeaveCoverDebug: () => vU,
      startLeaveCoverProbe: () => CU,
      whereIs: () => oU
    });
    var tU = FU(6311),
      aU = FU(4437);
    const gU = 2e3,
      pU = 32,
      nU = 80,
      NU = ".EverythingMenuBannerDiv";

    function dU(UU) {
      const uU = UU.trim().replace(/[\s=]+/g, ".").slice(0, nU);
      return "" === uU ? "-" : uU
    }

    function AU(UU, uU) {
      const FU = UU.getAttribute("src");
      if (null === FU || "" === FU.trim()) return "none";
      try {
        const UU = new URL(FU, uU);
        return "http:" === UU.protocol || "https:" === UU.protocol ? UU.hostname : UU.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function oU(UU, uU) {
      return null !== UU.closest(NU) ? "banner" : null !== uU && uU.contains(UU) ? "app" : "body"
    }

    function WU(UU, uU, FU, tU) {
      var aU, gU, pU, nU;
      if (null === UU || UU === uU || uU.contains(UU)) return null;
      const NU = null === (aU = UU.ownerDocument.defaultView) || void 0 === aU ? void 0 : aU.getComputedStyle(UU),
        WU = UU.getBoundingClientRect();
      return `leave covered ${[["trigger",tU],["where",oU(UU,FU)],["tag",UU.tagName.toLowerCase()],["id",dU(UU.id)],["class",dU(null!==(gU=UU.getAttribute("class"))&&void 0!==gU?gU:"")],["z",dU(null!==(pU=null===NU||void 0===NU?void 0:NU.zIndex)&&void 0!==pU?pU:"")],["position",dU(null!==(nU=null===NU||void 0===NU?void 0:NU.position)&&void 0!==nU?nU:"")],["size",`${Math.round(WU.width)}x${Math.round(WU.height)}`],["iframe","IFRAME"===UU.tagName?dU(AU(UU,UU.ownerDocument.baseURI)):"-"]].map((UU=>{let[uU,FU]=UU;return`${uU}=${FU}`})).join(" ")}`
    }

    function KU(UU) {
      const uU = UU.getBoundingClientRect();
      return 0 === uU.width || 0 === uU.height ? null : {
        x: uU.left + uU.width / 2,
        y: uU.top + uU.height / 2
      }
    }

    function xU(UU, uU) {
      const FU = UU.getBoundingClientRect(),
        tU = uU.getBoundingClientRect();
      return Math.max(FU.left, tU.left) < Math.min(FU.right, tU.right) && Math.max(FU.top, tU.top) < Math.min(FU.bottom, tU.bottom)
    }

    function LU(UU, uU, FU, tU) {
      const aU = UU.getBoundingClientRect();
      return uU >= aU.left - tU && uU <= aU.right + tU && FU >= aU.top - tU && FU <= aU.bottom + tU
    }

    function eU(UU) {
      (0, aU.l)("leavecover", UU)
    }
    const bU = new Set;

    function qU() {
      bU.clear()
    }

    function CU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eU;
      const FU = UU.ownerDocument,
        tU = FU.defaultView;
      if (null === tU) return () => {};
      const aU = (UU, FU) => {
          null === UU || bU.has(FU) || (bU.add(FU), uU(UU))
        },
        nU = uU => {
          const tU = UU.isConnected ? KU(UU) : null;
          if (null === tU) return;
          const gU = FU.elementFromPoint(tU.x, tU.y);
          if (null !== gU) {
            const tU = FU.getElementById("root");
            aU(WU(gU, UU, tU, uU), oU(gU, tU))
          }
        };
      let NU = null;
      const dU = UU => {
        NU = {
          x: UU.clientX,
          y: UU.clientY
        }
      };
      let AU = null;
      const qU = () => {
          AU = setTimeout((() => {
            AU = null;
            const uU = FU.activeElement;
            if ("IFRAME" !== (null === uU || void 0 === uU ? void 0 : uU.tagName) || !UU.isConnected) return;
            const tU = KU(UU),
              gU = null !== tU && LU(uU, tU.x, tU.y, 0),
              nU = NU,
              dU = null !== nU && LU(UU, nU.x, nU.y, pU);
            if (xU(uU, UU) && (gU || dU)) {
              const tU = FU.getElementById("root");
              aU(WU(uU, UU, tU, "blurIframe"), oU(uU, tU))
            }
          }), 0)
        },
        CU = tU.requestAnimationFrame((() => {
          nU("open")
        })),
        vU = setTimeout((() => {
          nU("recheck")
        }), gU);
      return tU.addEventListener("pointermove", dU, {
        capture: !0,
        passive: !0
      }), tU.addEventListener("pointerdown", dU, {
        capture: !0,
        passive: !0
      }), tU.addEventListener("blur", qU), () => {
        tU.cancelAnimationFrame(CU), clearTimeout(vU), null !== AU && clearTimeout(AU), tU.removeEventListener("pointermove", dU, {
          capture: !0
        }), tU.removeEventListener("pointerdown", dU, {
          capture: !0
        }), tU.removeEventListener("blur", qU)
      }
    }

    function vU() {
      (0, tU.f)(CU)
    }
  },
  6311: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      e: () => gU,
      f: () => aU
    });
    let tU = null;

    function aU(UU) {
      tU = UU
    }

    function gU() {
      return tU
    }

    function pU(UU) {
      return "bloxd" === UU.site && !UU.isMobileApp && !UU.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);