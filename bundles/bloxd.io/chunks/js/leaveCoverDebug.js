export const id = 50;
export const ids = [50];
export const modules = {
  6373: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      LEAVE_POINTER_MARGIN_PX: () => iF,
      RECHECK_MS: () => uF,
      iframeHost: () => kF,
      isNear: () => MF,
      leaveCoverLine: () => RF,
      overlaps: () => fF,
      resetLeaveCoverDebugForTest: () => LF,
      startLeaveCoverDebug: () => xF,
      startLeaveCoverProbe: () => CF,
      whereIs: () => tF
    });
    var KF = IF(6380),
      sF = IF(4290),
      AF = IF(2012);
    const uF = 2e3,
      iF = 32,
      bF = 80,
      oF = ".EverythingMenuBannerDiv",
      rF = "preroll";

    function GF(FF) {
      const cF = FF.trim().replace(/[\s=]+/g, ".").slice(0, bF);
      return "" === cF ? "-" : cF
    }

    function kF(FF, cF) {
      const IF = FF.getAttribute("src");
      if (null === IF || "" === IF.trim()) return "none";
      try {
        const FF = new URL(IF, cF);
        return "http:" === FF.protocol || "https:" === FF.protocol ? FF.hostname : FF.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function QF(FF) {
      const cF = FF.closest(`#${rF}`);
      return null === cF ? "no" : cF === FF ? "self" : "inside"
    }

    function YF(FF) {
      const cF = Number.parseFloat(FF.opacity);
      return Number.isNaN(cF) ? 1 : cF
    }

    function zF(FF, cF) {
      return String(Number(FF.toFixed(cF)))
    }
    const BF = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function JF(FF, cF) {
      const IF = cF.getComputedStyle(FF);
      let KF = YF(IF);
      for (let sF = FF.parentElement; null !== sF; sF = sF.parentElement) KF *= YF(cF.getComputedStyle(sF));
      return {
        opacity: `${GF(IF.opacity)}/${zF(KF,2)}`,
        visibility: GF(IF.visibility),
        display: GF(IF.display)
      }
    }

    function SF(FF) {
      const cF = FF.getBoundingClientRect();
      return `${Math.round(cF.width)}x${Math.round(cF.height)}`
    }

    function VF() {
      if ((0, AF.c)()) return "showing";
      const FF = (0, AF.b)();
      return null === FF ? "-" : zF(Math.max(0, performance.now() - FF.endedAt) / 1e3, 1)
    }

    function tF(FF, cF) {
      return null !== FF.closest(oF) ? "banner" : null !== cF && cF.contains(FF) ? "app" : "body"
    }

    function RF(FF, cF, IF, KF) {
      var sF, AF, uF;
      if (null === FF || FF === cF || cF.contains(FF)) return null;
      const iF = FF.ownerDocument.defaultView,
        bF = null === iF || void 0 === iF ? void 0 : iF.getComputedStyle(FF),
        oF = null === iF ? BF : JF(FF, iF),
        rF = "IFRAME" === FF.tagName ? FF : FF.contains(cF) ? null : FF.querySelector("iframe"),
        YF = null === rF || null === iF ? BF : JF(rF, iF);
      return `leave covered ${[["trigger",KF],["where",tF(FF,IF)],["tag",FF.tagName.toLowerCase()],["id",GF(FF.id)],["class",GF(null!==(sF=FF.getAttribute("class"))&&void 0!==sF?sF:"")],["z",GF(null!==(AF=null===bF||void 0===bF?void 0:bF.zIndex)&&void 0!==AF?AF:"")],["position",GF(null!==(uF=null===bF||void 0===bF?void 0:bF.position)&&void 0!==uF?uF:"")],["size",SF(FF)],["iframe",null===rF?"-":GF(kF(rF,FF.ownerDocument.baseURI))],["preroll",QF(FF)],["opacity",oF.opacity],["visibility",oF.visibility],["display",oF.display],["frameSize",null===rF?"-":SF(rF)],["frameOpacity",YF.opacity],["frameVisibility",YF.visibility],["frameDisplay",YF.display],["adEndedAgo",VF()]].map((FF=>{let[cF,IF]=FF;return`${cF}=${IF}`})).join(" ")}`
    }

    function pF(FF) {
      const cF = FF.getBoundingClientRect();
      return 0 === cF.width || 0 === cF.height ? null : {
        x: cF.left + cF.width / 2,
        y: cF.top + cF.height / 2
      }
    }

    function fF(FF, cF) {
      const IF = FF.getBoundingClientRect(),
        KF = cF.getBoundingClientRect();
      return Math.max(IF.left, KF.left) < Math.min(IF.right, KF.right) && Math.max(IF.top, KF.top) < Math.min(IF.bottom, KF.bottom)
    }

    function MF(FF, cF, IF, KF) {
      const sF = FF.getBoundingClientRect();
      return cF >= sF.left - KF && cF <= sF.right + KF && IF >= sF.top - KF && IF <= sF.bottom + KF
    }

    function eF(FF) {
      (0, sF.i)("leavecover", FF)
    }
    const DF = new Set;

    function LF() {
      DF.clear()
    }

    function CF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eF;
      const IF = FF.ownerDocument,
        KF = IF.defaultView;
      if (null === KF) return () => {};
      const sF = (FF, IF) => {
          null === FF || DF.has(IF) || (DF.add(IF), cF(FF))
        },
        AF = cF => {
          const KF = FF.isConnected ? pF(FF) : null;
          if (null === KF) return;
          const AF = IF.elementFromPoint(KF.x, KF.y);
          if (null !== AF) {
            const KF = IF.getElementById("root");
            sF(RF(AF, FF, KF, cF), tF(AF, KF))
          }
        };
      let bF = null;
      const oF = FF => {
        bF = {
          x: FF.clientX,
          y: FF.clientY
        }
      };
      let rF = null;
      const GF = () => {
          rF = setTimeout((() => {
            rF = null;
            const cF = IF.activeElement;
            if ("IFRAME" !== (null === cF || void 0 === cF ? void 0 : cF.tagName) || !FF.isConnected) return;
            const KF = pF(FF),
              AF = null !== KF && MF(cF, KF.x, KF.y, 0),
              uF = bF,
              oF = null !== uF && MF(FF, uF.x, uF.y, iF);
            if (fF(cF, FF) && (AF || oF)) {
              const KF = IF.getElementById("root");
              sF(RF(cF, FF, KF, "blurIframe"), tF(cF, KF))
            }
          }), 0)
        },
        kF = KF.requestAnimationFrame((() => {
          AF("open")
        })),
        QF = setTimeout((() => {
          AF("recheck")
        }), uF);
      return KF.addEventListener("pointermove", oF, {
        capture: !0,
        passive: !0
      }), KF.addEventListener("pointerdown", oF, {
        capture: !0,
        passive: !0
      }), KF.addEventListener("blur", GF), () => {
        KF.cancelAnimationFrame(kF), clearTimeout(QF), null !== rF && clearTimeout(rF), KF.removeEventListener("pointermove", oF, {
          capture: !0
        }), KF.removeEventListener("pointerdown", oF, {
          capture: !0
        }), KF.removeEventListener("blur", GF)
      }
    }

    function xF() {
      (0, KF.g)(CF)
    }
  },
  6380: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      f: () => AF,
      g: () => sF
    });
    let KF = null;

    function sF(FF) {
      KF = FF
    }

    function AF() {
      return KF
    }

    function uF(FF) {
      return "bloxd" === FF.site && !FF.isMobileApp && !FF.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);