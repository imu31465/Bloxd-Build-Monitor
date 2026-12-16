export const id = 56;
export const ids = [56];
export const modules = {
  7683: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      HOTBAR_SELECTOR: () => cI,
      POINTER_MARGIN_PX: () => KI,
      RECHECK_MS: () => ZI,
      iframeHost: () => CI,
      isNear: () => WI,
      leaveCoverLine: () => AI,
      overlaps: () => bI,
      resetLeaveCoverDebugForTest: () => oI,
      startLeaveCoverDebug: () => sI,
      startLeaveCoverProbe: () => fI,
      whereIs: () => NI
    });
    var pI = iI(7686),
      rI = iI(1746),
      mI = iI(7689),
      EI = iI(2394);
    const gI = 80;

    function wI(II) {
      const JI = II.trim().replace(/[\s=]+/g, ".").slice(0, gI);
      return "" === JI ? "-" : JI
    }

    function MI(II) {
      const JI = Number.parseFloat(II.opacity);
      return Number.isNaN(JI) ? 1 : JI
    }

    function uI(II, JI) {
      return String(Number(II.toFixed(JI)))
    }
    const xI = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function kI(II, JI) {
      const iI = JI.getComputedStyle(II);
      let pI = MI(iI);
      for (let rI = II.parentElement; null !== rI; rI = rI.parentElement) pI *= MI(JI.getComputedStyle(rI));
      return {
        opacity: `${wI(iI.opacity)}/${uI(pI,2)}`,
        visibility: wI(iI.visibility),
        display: wI(iI.display)
      }
    }

    function eI(II) {
      const JI = II.getBoundingClientRect();
      return `${Math.round(JI.width)}x${Math.round(JI.height)}`
    }

    function PI() {
      if ((0, EI.d)()) return "showing";
      const II = (0, EI.b)();
      return null === II ? "-" : LI(II.endedAt)
    }

    function DI() {
      const II = (0, EI.m)();
      return null === II ? "-" : uI(II / 1e3, 1)
    }

    function LI(II) {
      return uI(Math.max(0, performance.now() - II) / 1e3, 1)
    }

    function XI() {
      const {
        waiting: II,
        newest: JI
      } = (0, mI.e)();
      if (II) return "waiting";
      if (null === JI || null === JI.opened) return "-";
      const iI = `${JI.opened.why}.${LI(JI.opened.at)}`;
      return null === JI.shown ? iI : `${iI}>${JI.shown.why}.${LI(JI.shown.at)}`
    }
    const HI = 3;

    function qI() {
      const II = (0, mI.m)();
      if (null === II) return "-";
      if (0 === II.length) return "none";
      const JI = II.slice(0, HI).map((II => `${II.width}x${II.height}.${II.state}.${uI(II.playedS,1)}`)),
        iI = II.length - JI.length;
      return JI.join("+") + (iI > 0 ? `+${iI}more` : "")
    }

    function hI(II) {
      const JI = II.getElementById(mI.i),
        iI = II.defaultView;
      if (null === JI || null === iI) return "-";
      const pI = kI(JI, iI),
        rI = wI(iI.getComputedStyle(JI).pointerEvents || "auto"),
        EI = JI.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${eI(JI)}.${pI.display}.${pI.visibility}.${pI.opacity}.${rI}${EI}`
    }
    const ZI = 2e3,
      KI = 32,
      yI = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      cI = ".HotBarContainer",
      nI = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function CI(II, JI) {
      const iI = II.getAttribute("src");
      if (null === iI || "" === iI.trim()) return "none";
      try {
        const II = new URL(iI, JI);
        return "http:" === II.protocol || "https:" === II.protocol ? II.hostname : II.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function FI(II) {
      const JI = II.closest(`#${mI.i}`);
      return null === JI ? "no" : JI === II ? "self" : "inside"
    }

    function NI(II, JI) {
      return null !== II.closest(yI) ? "banner" : null !== JI && JI.contains(II) ? "app" : "body"
    }

    function AI(II, JI, iI, pI, rI) {
      var mI, EI, gI;
      if (null === II || function(II, JI, iI) {
          return II === JI || JI.contains(II) || "hotbar" === iI && null !== II.closest(nI)
        }(II, JI, rI)) return null;
      const MI = II.ownerDocument.defaultView,
        uI = null === MI || void 0 === MI ? void 0 : MI.getComputedStyle(II),
        LI = null === MI ? xI : kI(II, MI),
        HI = "IFRAME" === II.tagName ? II : II.contains(JI) ? null : II.querySelector("iframe"),
        ZI = null === HI || null === MI ? xI : kI(HI, MI);
      var KI;
      return `${rI} covered ${[["trigger",pI],["where",NI(II,iI)],["tag",II.tagName.toLowerCase()],["id",wI(II.id)],["class",wI(null!==(mI=II.getAttribute("class"))&&void 0!==mI?mI:"")],["z",wI(null!==(EI=null===uI||void 0===uI?void 0:uI.zIndex)&&void 0!==EI?EI:"")],["position",wI(null!==(gI=null===uI||void 0===uI?void 0:uI.position)&&void 0!==gI?gI:"")],["size",eI(II)],["iframe",null===HI?"-":wI(CI(HI,II.ownerDocument.baseURI))],["preroll",FI(II)],["opacity",LI.opacity],["visibility",LI.visibility],["display",LI.display],["frameSize",null===HI?"-":eI(HI)],["frameOpacity",ZI.opacity],["frameVisibility",ZI.visibility],["frameDisplay",ZI.display],...(KI=II.ownerDocument,[["adEndedAgo",PI()],["adRequestedAgo",DI()],["gate",XI()],["adVideo",qI()],["prerollLayer",hI(KI)]])].map((II=>{let[JI,iI]=II;return`${JI}=${iI}`})).join(" ")}`
    }

    function VI(II) {
      const JI = II.getBoundingClientRect();
      return 0 === JI.width || 0 === JI.height ? null : {
        x: JI.left + JI.width / 2,
        y: JI.top + JI.height / 2
      }
    }

    function bI(II, JI) {
      const iI = II.getBoundingClientRect(),
        pI = JI.getBoundingClientRect();
      return Math.max(iI.left, pI.left) < Math.min(iI.right, pI.right) && Math.max(iI.top, pI.top) < Math.min(iI.bottom, pI.bottom)
    }

    function WI(II, JI, iI, pI) {
      const rI = II.getBoundingClientRect();
      return JI >= rI.left - pI && JI <= rI.right + pI && iI >= rI.top - pI && iI <= rI.bottom + pI
    }

    function GI(II) {
      (0, rI.k)("leavecover", II)
    }
    const jI = new Set;

    function oI() {
      jI.clear()
    }

    function fI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GI;
      const pI = II.ownerDocument,
        rI = pI.defaultView;
      if (null === rI) return () => {};
      const mI = (II, JI, rI, mI) => {
          if (null === II) return;
          const EI = pI.getElementById("root"),
            gI = `${mI}.${NI(II,EI)}`,
            wI = AI(II, JI, EI, rI, mI);
          null === wI || jI.has(gI) || (jI.add(gI), iI(wI))
        },
        EI = iI => {
          const rI = II.isConnected ? VI(II) : null;
          null !== rI && mI(pI.elementFromPoint(rI.x, rI.y), II, iI, JI)
        };
      let gI = null;
      const wI = II => {
          gI = {
            x: II.clientX,
            y: II.clientY
          }
        },
        MI = "inventory" === JI || "chest" === JI,
        uI = (II, JI, iI) => {
          const pI = VI(JI),
            rI = null !== pI && WI(II, pI.x, pI.y, 0),
            EI = gI,
            wI = null !== EI && WI(JI, EI.x, EI.y, KI);
          bI(II, JI) && (rI || wI) && mI(II, JI, "blurIframe", iI)
        };
      let xI = null;
      const kI = () => {
          xI = setTimeout((() => {
            xI = null;
            const iI = pI.activeElement;
            if ("IFRAME" !== (null === iI || void 0 === iI ? void 0 : iI.tagName) || !II.isConnected) return;
            uI(iI, II, JI);
            const rI = MI ? pI.querySelector(cI) : null;
            null !== rI && uI(iI, rI, "hotbar")
          }), 0)
        },
        eI = rI.requestAnimationFrame((() => {
          EI("open")
        })),
        PI = setTimeout((() => {
          EI("recheck")
        }), ZI),
        DI = MI ? II => {
          wI(II);
          const JI = pI.querySelector(cI);
          null !== JI && WI(JI, II.clientX, II.clientY, 0) && mI(pI.elementFromPoint(II.clientX, II.clientY), JI, "pointerup" === II.type ? "pointerup" : "pointerdown", "hotbar")
        } : wI;
      return rI.addEventListener("pointermove", wI, {
        capture: !0,
        passive: !0
      }), rI.addEventListener("pointerdown", DI, {
        capture: !0,
        passive: !0
      }), rI.addEventListener("pointerup", DI, {
        capture: !0,
        passive: !0
      }), rI.addEventListener("blur", kI), () => {
        rI.cancelAnimationFrame(eI), clearTimeout(PI), null !== xI && clearTimeout(xI), rI.removeEventListener("pointermove", wI, {
          capture: !0
        }), rI.removeEventListener("pointerdown", DI, {
          capture: !0
        }), rI.removeEventListener("pointerup", DI, {
          capture: !0
        }), rI.removeEventListener("blur", kI)
      }
    }

    function sI() {
      (0, pI.i)(((II, JI) => fI(II, JI)))
    }
  },
  7686: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      i: () => rI
    });
    let pI = null;

    function rI(II) {
      pI = II
    }

    function mI() {
      return pI
    }
  },
  7689: (II, JI, iI) => {
    iI.d(JI, {
      b: () => qI,
      e: () => xI,
      i: () => rI,
      m: () => kI,
      q: () => LI
    });
    var pI = iI(7698);
    const rI = "preroll",
      mI = "PrerollWaiting",
      EI = 1e4,
      gI = /click the play icon/i,
      wI = 200;
    let MI = 0,
      uI = null;

    function xI() {
      return {
        waiting: MI > 0,
        newest: uI
      }
    }

    function kI() {
      const II = document.getElementById(rI);
      return null === II ? null : eI(II).filter(PI).map((II => ({
        width: II.clientWidth,
        height: II.clientHeight,
        state: II.ended ? "ended" : DI(II) ? "playing" : "paused",
        playedS: II.currentTime
      })))
    }

    function eI(II) {
      const JI = [...II.querySelectorAll("video")];
      for (const iI of II.querySelectorAll("iframe")) {
        let II = null;
        try {
          II = iI.contentDocument
        } catch {}
        null !== II && JI.push(...eI(II))
      }
      return JI
    }

    function PI(II) {
      return II.clientWidth > 1 && II.clientHeight > 1
    }

    function DI(II) {
      return !II.paused && II.currentTime > 0
    }
    const LI = 6e4,
      XI = 1e3,
      HI = 5e3;

    function qI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI;
      const xI = document.getElementById(rI);
      if (null === xI) return II(!0), () => {};
      const kI = {
        opened: null,
        shown: null
      };
      uI = kI;
      let qI = !1;
      const hI = II => {
        qI || (qI = !0, kI.opened = {
          why: II,
          at: performance.now()
        }, clearTimeout(SI), MI--, 0 === MI && xI.classList.remove(mI))
      };
      let ZI = !1;
      const KI = JI => {
          if (ZI) return;
          ZI = !0, clearInterval(WI), clearTimeout(TI), bI.disconnect(), nI.clear();
          for (const II of oI) II.removeEventListener("resize", jI);
          window.removeEventListener("orientationchange", jI), NI.abort();
          const iI = qI;
          hI(JI), "ended" !== JI && (iI && (kI.shown = {
            why: JI,
            at: performance.now()
          }), II(!0))
        },
        yI = new WeakSet,
        cI = new WeakSet,
        nI = new Set,
        CI = II => {
          bI.observe(II, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        FI = new WeakSet,
        NI = new AbortController,
        AI = II => {
          if (ZI) return;
          FI.has(II) || (FI.add(II), II.addEventListener("load", (() => {
            AI(II)
          }), {
            signal: NI.signal
          }));
          let JI = null;
          try {
            JI = II.contentDocument
          } catch {}
          if (null !== JI && !nI.has(JI)) {
            nI.add(JI), CI(JI);
            for (const II of JI.querySelectorAll("iframe")) AI(II)
          }
        },
        VI = II => {
          let JI = !1;
          for (const rI of II) {
            var iI;
            "characterData" === rI.type && gI.test(null !== (iI = rI.target.textContent) && void 0 !== iI ? iI : "") && (JI = !0), "attributes" === rI.type && (null === rI.oldValue || rI.target.hasAttribute("autoplay") || yI.add(rI.target));
            for (const II of rI.addedNodes) {
              var pI;
              if (gI.test(null !== (pI = II.textContent) && void 0 !== pI ? pI : "") && (JI = !0), "IFRAME" === II.nodeName) AI(II);
              else if (II.nodeType === Node.ELEMENT_NODE)
                for (const JI of II.querySelectorAll("iframe")) AI(JI)
            }
          }
          JI && KI("clickToPlay")
        },
        bI = new MutationObserver(VI);
      CI(xI);
      for (const pI of xI.querySelectorAll("iframe")) AI(pI);
      MI++, xI.classList.add(mI);
      const WI = setInterval((() => {
        if (VI(bI.takeRecords()), !ZI) {
          for (const II of xI.querySelectorAll("iframe")) AI(II);
          if ((0, pI.e)(xI)) KI("frame");
          else
            for (const II of eI(xI))
              if (II.autoplay ? cI.add(II) : cI.has(II) && yI.add(II), PI(II) && (DI(II) || yI.has(II) && !II.autoplay)) return void KI("video")
        }
      }), wI);
      let GI = -1 / 0;
      const jI = () => {
          GI = Date.now()
        },
        oI = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const pI of oI) pI.addEventListener("resize", jI);
      window.addEventListener("orientationchange", jI);
      const fI = Date.now(),
        sI = fI + JI + HI,
        tI = () => {
          const JI = GI + XI - Date.now();
          JI > 0 && Date.now() < sI ? SI = setTimeout(tI, Math.min(JI, sI - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-fI)/1e3}s, letting it take clicks`), hI("bound"), II(!1))
        };
      let SI = setTimeout(tI, JI);
      const TI = setTimeout((() => {
        KI("ended")
      }), Math.max(JI, iI));
      return () => {
        KI("ended")
      }
    }
  },
  7698: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      f: () => mI,
      i: () => pI
    });
    const pI = .05,
      rI = .25;

    function mI(II, JI) {
      const iI = Number.parseFloat(JI.getComputedStyle(II).opacity);
      return Number.isNaN(iI) ? 1 : iI
    }

    function EI(II, JI, iI) {
      let pI = 1,
        rI = II;
      for (; null !== rI;) pI *= mI(rI, iI), rI = rI === JI ? null : rI.parentElement;
      return pI
    }

    function gI(II) {
      const JI = II.ownerDocument.defaultView;
      if (null === JI) return !1;
      const iI = JI.innerWidth * JI.innerHeight * rI;
      for (const rI of II.querySelectorAll("iframe")) {
        var mI;
        if (!(rI.clientWidth * rI.clientHeight < iI || !1 === (null === (mI = rI.checkVisibility) || void 0 === mI ? void 0 : mI.call(rI, {
            visibilityProperty: !0
          }))) && EI(rI, II, JI) >= pI) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);