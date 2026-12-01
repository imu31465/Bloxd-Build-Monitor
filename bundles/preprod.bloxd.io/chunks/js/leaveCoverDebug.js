export const id = 49;
export const ids = [49];
export const modules = {
  5953: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      LEAVE_POINTER_MARGIN_PX: () => WF,
      RECHECK_MS: () => vF,
      iframeHost: () => CF,
      isNear: () => sF,
      leaveCoverLine: () => gF,
      overlaps: () => lF,
      resetLeaveCoverDebugForTest: () => JF,
      startLeaveCoverDebug: () => DF,
      startLeaveCoverProbe: () => RF,
      whereIs: () => qF
    });
    var HF = pF(5956),
      oF = pF(4155);
    const vF = 2e3,
      WF = 32,
      tF = 80,
      KF = ".EverythingMenuBannerDiv";

    function zF(FF) {
      const jF = FF.trim().replace(/[\s=]+/g, ".").slice(0, tF);
      return "" === jF ? "-" : jF
    }

    function CF(FF, jF) {
      const pF = FF.getAttribute("src");
      if (null === pF || "" === pF.trim()) return "none";
      try {
        const FF = new URL(pF, jF);
        return "http:" === FF.protocol || "https:" === FF.protocol ? FF.hostname : FF.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function qF(FF, jF) {
      return null !== FF.closest(KF) ? "banner" : null !== jF && jF.contains(FF) ? "app" : "body"
    }

    function gF(FF, jF, pF, HF) {
      var oF, vF, WF, tF;
      if (null === FF || FF === jF || jF.contains(FF)) return null;
      const KF = null === (oF = FF.ownerDocument.defaultView) || void 0 === oF ? void 0 : oF.getComputedStyle(FF),
        gF = FF.getBoundingClientRect();
      return `leave covered ${[["trigger",HF],["where",qF(FF,pF)],["tag",FF.tagName.toLowerCase()],["id",zF(FF.id)],["class",zF(null!==(vF=FF.getAttribute("class"))&&void 0!==vF?vF:"")],["z",zF(null!==(WF=null===KF||void 0===KF?void 0:KF.zIndex)&&void 0!==WF?WF:"")],["position",zF(null!==(tF=null===KF||void 0===KF?void 0:KF.position)&&void 0!==tF?tF:"")],["size",`${Math.round(gF.width)}x${Math.round(gF.height)}`],["iframe","IFRAME"===FF.tagName?zF(CF(FF,FF.ownerDocument.baseURI)):"-"]].map((FF=>{let[jF,pF]=FF;return`${jF}=${pF}`})).join(" ")}`
    }

    function iF(FF) {
      const jF = FF.getBoundingClientRect();
      return 0 === jF.width || 0 === jF.height ? null : {
        x: jF.left + jF.width / 2,
        y: jF.top + jF.height / 2
      }
    }

    function lF(FF, jF) {
      const pF = FF.getBoundingClientRect(),
        HF = jF.getBoundingClientRect();
      return Math.max(pF.left, HF.left) < Math.min(pF.right, HF.right) && Math.max(pF.top, HF.top) < Math.min(pF.bottom, HF.bottom)
    }

    function sF(FF, jF, pF, HF) {
      const oF = FF.getBoundingClientRect();
      return jF >= oF.left - HF && jF <= oF.right + HF && pF >= oF.top - HF && pF <= oF.bottom + HF
    }

    function ZF(FF) {
      (0, oF.m)("leavecover", FF)
    }
    const yF = new Set;

    function JF() {
      yF.clear()
    }

    function RF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZF;
      const pF = FF.ownerDocument,
        HF = pF.defaultView;
      if (null === HF) return () => {};
      const oF = (FF, pF) => {
          null === FF || yF.has(pF) || (yF.add(pF), jF(FF))
        },
        tF = jF => {
          const HF = FF.isConnected ? iF(FF) : null;
          if (null === HF) return;
          const vF = pF.elementFromPoint(HF.x, HF.y);
          if (null !== vF) {
            const HF = pF.getElementById("root");
            oF(gF(vF, FF, HF, jF), qF(vF, HF))
          }
        };
      let KF = null;
      const zF = FF => {
        KF = {
          x: FF.clientX,
          y: FF.clientY
        }
      };
      let CF = null;
      const JF = () => {
          CF = setTimeout((() => {
            CF = null;
            const jF = pF.activeElement;
            if ("IFRAME" !== (null === jF || void 0 === jF ? void 0 : jF.tagName) || !FF.isConnected) return;
            const HF = iF(FF),
              vF = null !== HF && sF(jF, HF.x, HF.y, 0),
              tF = KF,
              zF = null !== tF && sF(FF, tF.x, tF.y, WF);
            if (lF(jF, FF) && (vF || zF)) {
              const HF = pF.getElementById("root");
              oF(gF(jF, FF, HF, "blurIframe"), qF(jF, HF))
            }
          }), 0)
        },
        RF = HF.requestAnimationFrame((() => {
          tF("open")
        })),
        DF = setTimeout((() => {
          tF("recheck")
        }), vF);
      return HF.addEventListener("pointermove", zF, {
        capture: !0,
        passive: !0
      }), HF.addEventListener("pointerdown", zF, {
        capture: !0,
        passive: !0
      }), HF.addEventListener("blur", JF), () => {
        HF.cancelAnimationFrame(RF), clearTimeout(DF), null !== CF && clearTimeout(CF), HF.removeEventListener("pointermove", zF, {
          capture: !0
        }), HF.removeEventListener("pointerdown", zF, {
          capture: !0
        }), HF.removeEventListener("blur", JF)
      }
    }

    function DF() {
      (0, HF.h)(RF)
    }
  },
  5956: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      d: () => vF,
      h: () => oF
    });
    let HF = null;

    function oF(FF) {
      HF = FF
    }

    function vF() {
      return HF
    }

    function WF(FF) {
      return "bloxd" === FF.site && !FF.isMobileApp && !FF.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);