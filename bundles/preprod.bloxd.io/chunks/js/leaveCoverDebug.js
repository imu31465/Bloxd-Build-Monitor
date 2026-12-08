export const id = 50;
export const ids = [50];
export const modules = {
  6710: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      LEAVE_POINTER_MARGIN_PX: () => lP,
      RECHECK_MS: () => GP,
      iframeHost: () => jP,
      isNear: () => hP,
      leaveCoverLine: () => nP,
      overlaps: () => TP,
      resetLeaveCoverDebugForTest: () => iP,
      startLeaveCoverDebug: () => mP,
      startLeaveCoverProbe: () => WP,
      whereIs: () => ZP
    });
    var AP = RP(6717),
      fP = RP(4492),
      sP = RP(2133),
      SP = RP(6720);
    const GP = 2e3,
      lP = 32,
      wP = 80,
      IP = ".EverythingMenuBannerDiv";

    function gP(PP) {
      const JP = PP.trim().replace(/[\s=]+/g, ".").slice(0, wP);
      return "" === JP ? "-" : JP
    }

    function jP(PP, JP) {
      const RP = PP.getAttribute("src");
      if (null === RP || "" === RP.trim()) return "none";
      try {
        const PP = new URL(RP, JP);
        return "http:" === PP.protocol || "https:" === PP.protocol ? PP.hostname : PP.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function vP(PP) {
      const JP = PP.closest(`#${SP.g}`);
      return null === JP ? "no" : JP === PP ? "self" : "inside"
    }

    function yP(PP) {
      const JP = Number.parseFloat(PP.opacity);
      return Number.isNaN(JP) ? 1 : JP
    }

    function zP(PP, JP) {
      return String(Number(PP.toFixed(JP)))
    }
    const pP = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function xP(PP, JP) {
      const RP = JP.getComputedStyle(PP);
      let AP = yP(RP);
      for (let fP = PP.parentElement; null !== fP; fP = fP.parentElement) AP *= yP(JP.getComputedStyle(fP));
      return {
        opacity: `${gP(RP.opacity)}/${zP(AP,2)}`,
        visibility: gP(RP.visibility),
        display: gP(RP.display)
      }
    }

    function LP(PP) {
      const JP = PP.getBoundingClientRect();
      return `${Math.round(JP.width)}x${Math.round(JP.height)}`
    }

    function HP() {
      if ((0, sP.h)()) return "showing";
      const PP = (0, sP.e)();
      return null === PP ? "-" : zP(Math.max(0, performance.now() - PP.endedAt) / 1e3, 1)
    }

    function ZP(PP, JP) {
      return null !== PP.closest(IP) ? "banner" : null !== JP && JP.contains(PP) ? "app" : "body"
    }

    function nP(PP, JP, RP, AP) {
      var fP, sP, SP;
      if (null === PP || PP === JP || JP.contains(PP)) return null;
      const GP = PP.ownerDocument.defaultView,
        lP = null === GP || void 0 === GP ? void 0 : GP.getComputedStyle(PP),
        wP = null === GP ? pP : xP(PP, GP),
        IP = "IFRAME" === PP.tagName ? PP : PP.contains(JP) ? null : PP.querySelector("iframe"),
        yP = null === IP || null === GP ? pP : xP(IP, GP);
      return `leave covered ${[["trigger",AP],["where",ZP(PP,RP)],["tag",PP.tagName.toLowerCase()],["id",gP(PP.id)],["class",gP(null!==(fP=PP.getAttribute("class"))&&void 0!==fP?fP:"")],["z",gP(null!==(sP=null===lP||void 0===lP?void 0:lP.zIndex)&&void 0!==sP?sP:"")],["position",gP(null!==(SP=null===lP||void 0===lP?void 0:lP.position)&&void 0!==SP?SP:"")],["size",LP(PP)],["iframe",null===IP?"-":gP(jP(IP,PP.ownerDocument.baseURI))],["preroll",vP(PP)],["opacity",wP.opacity],["visibility",wP.visibility],["display",wP.display],["frameSize",null===IP?"-":LP(IP)],["frameOpacity",yP.opacity],["frameVisibility",yP.visibility],["frameDisplay",yP.display],["adEndedAgo",HP()]].map((PP=>{let[JP,RP]=PP;return`${JP}=${RP}`})).join(" ")}`
    }

    function DP(PP) {
      const JP = PP.getBoundingClientRect();
      return 0 === JP.width || 0 === JP.height ? null : {
        x: JP.left + JP.width / 2,
        y: JP.top + JP.height / 2
      }
    }

    function TP(PP, JP) {
      const RP = PP.getBoundingClientRect(),
        AP = JP.getBoundingClientRect();
      return Math.max(RP.left, AP.left) < Math.min(RP.right, AP.right) && Math.max(RP.top, AP.top) < Math.min(RP.bottom, AP.bottom)
    }

    function hP(PP, JP, RP, AP) {
      const fP = PP.getBoundingClientRect();
      return JP >= fP.left - AP && JP <= fP.right + AP && RP >= fP.top - AP && RP <= fP.bottom + AP
    }

    function aP(PP) {
      (0, fP.e)("leavecover", PP)
    }
    const YP = new Set;

    function iP() {
      YP.clear()
    }

    function WP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aP;
      const RP = PP.ownerDocument,
        AP = RP.defaultView;
      if (null === AP) return () => {};
      const fP = (PP, RP) => {
          null === PP || YP.has(RP) || (YP.add(RP), JP(PP))
        },
        sP = JP => {
          const AP = PP.isConnected ? DP(PP) : null;
          if (null === AP) return;
          const sP = RP.elementFromPoint(AP.x, AP.y);
          if (null !== sP) {
            const AP = RP.getElementById("root");
            fP(nP(sP, PP, AP, JP), ZP(sP, AP))
          }
        };
      let SP = null;
      const wP = PP => {
        SP = {
          x: PP.clientX,
          y: PP.clientY
        }
      };
      let IP = null;
      const gP = () => {
          IP = setTimeout((() => {
            IP = null;
            const JP = RP.activeElement;
            if ("IFRAME" !== (null === JP || void 0 === JP ? void 0 : JP.tagName) || !PP.isConnected) return;
            const AP = DP(PP),
              sP = null !== AP && hP(JP, AP.x, AP.y, 0),
              GP = SP,
              wP = null !== GP && hP(PP, GP.x, GP.y, lP);
            if (TP(JP, PP) && (sP || wP)) {
              const AP = RP.getElementById("root");
              fP(nP(JP, PP, AP, "blurIframe"), ZP(JP, AP))
            }
          }), 0)
        },
        jP = AP.requestAnimationFrame((() => {
          sP("open")
        })),
        vP = setTimeout((() => {
          sP("recheck")
        }), GP);
      return AP.addEventListener("pointermove", wP, {
        capture: !0,
        passive: !0
      }), AP.addEventListener("pointerdown", wP, {
        capture: !0,
        passive: !0
      }), AP.addEventListener("blur", gP), () => {
        AP.cancelAnimationFrame(jP), clearTimeout(vP), null !== IP && clearTimeout(IP), AP.removeEventListener("pointermove", wP, {
          capture: !0
        }), AP.removeEventListener("pointerdown", wP, {
          capture: !0
        }), AP.removeEventListener("blur", gP)
      }
    }

    function mP() {
      (0, AP.i)(WP)
    }
  },
  6717: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      g: () => sP,
      i: () => fP
    });
    let AP = null;

    function fP(PP) {
      AP = PP
    }

    function sP() {
      return AP
    }

    function SP(PP) {
      return "bloxd" === PP.site && !PP.isMobileApp && !PP.isTouchScreen
    }
  },
  6720: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      g: () => fP,
      j: () => vP
    });
    var AP = RP(6722);
    const fP = "preroll",
      sP = "PrerollWaiting",
      SP = 1e4,
      GP = /click the play icon/i,
      lP = 200;
    let wP = 0;

    function IP(PP) {
      const JP = [...PP.querySelectorAll("video")];
      for (const RP of PP.querySelectorAll("iframe")) {
        let PP = null;
        try {
          PP = RP.contentDocument
        } catch {}
        null !== PP && JP.push(...IP(PP))
      }
      return JP
    }

    function gP(PP) {
      return PP.clientWidth > 1 && PP.clientHeight > 1
    }

    function jP(PP) {
      return !PP.paused && PP.currentTime > 0
    }
    const vP = 6e4,
      yP = 1e3,
      zP = 5e3;

    function pP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vP;
      const pP = document.getElementById(fP);
      if (null === pP) return PP(!0), () => {};
      let xP = !1;
      const LP = () => {
        xP || (xP = !0, clearTimeout(kP), wP--, 0 === wP && pP.classList.remove(sP))
      };
      let HP = !1;
      const ZP = JP => {
          if (!HP) {
            HP = !0, clearInterval(OP), clearTimeout(qP), mP.disconnect(), TP.clear();
            for (const PP of oP) PP.removeEventListener("resize", XP);
            window.removeEventListener("orientationchange", XP), YP.abort(), LP(), JP && PP(!0)
          }
        },
        nP = new WeakSet,
        DP = new WeakSet,
        TP = new Set,
        hP = PP => {
          mP.observe(PP, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        aP = new WeakSet,
        YP = new AbortController,
        iP = PP => {
          if (HP) return;
          aP.has(PP) || (aP.add(PP), PP.addEventListener("load", (() => {
            iP(PP)
          }), {
            signal: YP.signal
          }));
          let JP = null;
          try {
            JP = PP.contentDocument
          } catch {}
          if (null !== JP && !TP.has(JP)) {
            TP.add(JP), hP(JP);
            for (const PP of JP.querySelectorAll("iframe")) iP(PP)
          }
        },
        WP = PP => {
          let JP = !1;
          for (const fP of PP) {
            var RP;
            "characterData" === fP.type && GP.test(null !== (RP = fP.target.textContent) && void 0 !== RP ? RP : "") && (JP = !0), "attributes" === fP.type && (null === fP.oldValue || fP.target.hasAttribute("autoplay") || nP.add(fP.target));
            for (const PP of fP.addedNodes) {
              var AP;
              if (GP.test(null !== (AP = PP.textContent) && void 0 !== AP ? AP : "") && (JP = !0), "IFRAME" === PP.nodeName) iP(PP);
              else if (PP.nodeType === Node.ELEMENT_NODE)
                for (const JP of PP.querySelectorAll("iframe")) iP(JP)
            }
          }
          JP && ZP(!0)
        },
        mP = new MutationObserver(WP);
      hP(pP);
      for (const AP of pP.querySelectorAll("iframe")) iP(AP);
      wP++, pP.classList.add(sP);
      const OP = setInterval((() => {
        if (WP(mP.takeRecords()), !HP) {
          for (const PP of pP.querySelectorAll("iframe")) iP(PP);
          if ((0, AP.e)(pP)) ZP(!0);
          else
            for (const PP of IP(pP))
              if (PP.autoplay ? DP.add(PP) : DP.has(PP) && nP.add(PP), gP(PP) && (jP(PP) || nP.has(PP) && !PP.autoplay)) return void ZP(!0)
        }
      }), lP);
      let rP = -1 / 0;
      const XP = () => {
          rP = Date.now()
        },
        oP = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const AP of oP) AP.addEventListener("resize", XP);
      window.addEventListener("orientationchange", XP);
      const NP = Date.now(),
        cP = NP + JP + zP,
        FP = () => {
          const JP = rP + yP - Date.now();
          JP > 0 && Date.now() < cP ? kP = setTimeout(FP, Math.min(JP, cP - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-NP)/1e3}s, letting it take clicks`), LP(), PP(!1))
        };
      let kP = setTimeout(FP, JP);
      const qP = setTimeout((() => {
        ZP(!1)
      }), Math.max(JP, RP));
      return () => {
        ZP(!1)
      }
    }
  },
  6722: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => sP,
      h: () => AP
    });
    const AP = .05,
      fP = .25;

    function sP(PP, JP) {
      const RP = Number.parseFloat(JP.getComputedStyle(PP).opacity);
      return Number.isNaN(RP) ? 1 : RP
    }

    function SP(PP, JP, RP) {
      let AP = 1,
        fP = PP;
      for (; null !== fP;) AP *= sP(fP, RP), fP = fP === JP ? null : fP.parentElement;
      return AP
    }

    function GP(PP) {
      const JP = PP.ownerDocument.defaultView;
      if (null === JP) return !1;
      const RP = JP.innerWidth * JP.innerHeight * fP;
      for (const fP of PP.querySelectorAll("iframe")) {
        var sP;
        if (!(fP.clientWidth * fP.clientHeight < RP || !1 === (null === (sP = fP.checkVisibility) || void 0 === sP ? void 0 : sP.call(fP, {
            visibilityProperty: !0
          }))) && SP(fP, PP, JP) >= AP) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);