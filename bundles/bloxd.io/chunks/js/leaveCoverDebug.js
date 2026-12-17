export const id = 56;
export const ids = [56];
export const modules = {
  7790: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      HOTBAR_SELECTOR: () => SU,
      POINTER_MARGIN_PX: () => RU,
      RECHECK_MS: () => DU,
      iframeHost: () => NU,
      isNear: () => rU,
      leaveCoverLine: () => EU,
      overlaps: () => ZU,
      resetLeaveCoverDebugForTest: () => GU,
      startLeaveCoverDebug: () => VU,
      startLeaveCoverProbe: () => hU,
      whereIs: () => oU
    });
    var nU = eU(7796),
      FU = eU(1731),
      OU = eU(7805),
      pU = eU(2408);
    const KU = 80;

    function TU(UU) {
      const jU = UU.trim().replace(/[\s=]+/g, ".").slice(0, KU);
      return "" === jU ? "-" : jU
    }

    function wU(UU) {
      const jU = Number.parseFloat(UU.opacity);
      return Number.isNaN(jU) ? 1 : jU
    }

    function qU(UU, jU) {
      return String(Number(UU.toFixed(jU)))
    }
    const uU = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function AU(UU, jU) {
      const eU = jU.getComputedStyle(UU);
      let nU = wU(eU);
      for (let FU = UU.parentElement; null !== FU; FU = FU.parentElement) nU *= wU(jU.getComputedStyle(FU));
      return {
        opacity: `${TU(eU.opacity)}/${qU(nU,2)}`,
        visibility: TU(eU.visibility),
        display: TU(eU.display)
      }
    }

    function lU(UU) {
      const jU = UU.getBoundingClientRect();
      return `${Math.round(jU.width)}x${Math.round(jU.height)}`
    }

    function JU() {
      if ((0, pU.g)()) return "showing";
      const UU = (0, pU.e)();
      return null === UU ? "-" : aU(UU.endedAt)
    }

    function WU() {
      const UU = (0, pU.r)();
      return null === UU ? "-" : qU(UU / 1e3, 1)
    }

    function aU(UU) {
      return qU(Math.max(0, performance.now() - UU) / 1e3, 1)
    }

    function zU() {
      const {
        waiting: UU,
        newest: jU
      } = (0, OU.h)();
      if (UU) return "waiting";
      if (null === jU || null === jU.opened) return "-";
      const eU = `${jU.opened.why}.${aU(jU.opened.at)}`;
      return null === jU.shown ? eU : `${eU}>${jU.shown.why}.${aU(jU.shown.at)}`
    }
    const fU = 3;

    function tU() {
      const UU = (0, OU.k)();
      if (null === UU) return "-";
      if (0 === UU.length) return "none";
      const jU = UU.slice(0, fU).map((UU => `${UU.width}x${UU.height}.${UU.state}.${qU(UU.playedS,1)}`)),
        eU = UU.length - jU.length;
      return jU.join("+") + (eU > 0 ? `+${eU}more` : "")
    }

    function HU(UU) {
      const jU = UU.getElementById(OU.j),
        eU = UU.defaultView;
      if (null === jU || null === eU) return "-";
      const nU = AU(jU, eU),
        FU = TU(eU.getComputedStyle(jU).pointerEvents || "auto"),
        pU = jU.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${lU(jU)}.${nU.display}.${nU.visibility}.${nU.opacity}.${FU}${pU}`
    }
    const DU = 2e3,
      RU = 32,
      LU = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      SU = ".HotBarContainer",
      cU = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function NU(UU, jU) {
      const eU = UU.getAttribute("src");
      if (null === eU || "" === eU.trim()) return "none";
      try {
        const UU = new URL(eU, jU);
        return "http:" === UU.protocol || "https:" === UU.protocol ? UU.hostname : UU.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function XU(UU) {
      const jU = UU.closest(`#${OU.j}`);
      return null === jU ? "no" : jU === UU ? "self" : "inside"
    }

    function oU(UU, jU) {
      return null !== UU.closest(LU) ? "banner" : null !== jU && jU.contains(UU) ? "app" : "body"
    }

    function EU(UU, jU, eU, nU, FU) {
      var OU, pU, KU;
      if (null === UU || function(UU, jU, eU) {
          return UU === jU || jU.contains(UU) || "hotbar" === eU && null !== UU.closest(cU)
        }(UU, jU, FU)) return null;
      const wU = UU.ownerDocument.defaultView,
        qU = null === wU || void 0 === wU ? void 0 : wU.getComputedStyle(UU),
        aU = null === wU ? uU : AU(UU, wU),
        fU = "IFRAME" === UU.tagName ? UU : UU.contains(jU) ? null : UU.querySelector("iframe"),
        DU = null === fU || null === wU ? uU : AU(fU, wU);
      var RU;
      return `${FU} covered ${[["trigger",nU],["where",oU(UU,eU)],["tag",UU.tagName.toLowerCase()],["id",TU(UU.id)],["class",TU(null!==(OU=UU.getAttribute("class"))&&void 0!==OU?OU:"")],["z",TU(null!==(pU=null===qU||void 0===qU?void 0:qU.zIndex)&&void 0!==pU?pU:"")],["position",TU(null!==(KU=null===qU||void 0===qU?void 0:qU.position)&&void 0!==KU?KU:"")],["size",lU(UU)],["iframe",null===fU?"-":TU(NU(fU,UU.ownerDocument.baseURI))],["preroll",XU(UU)],["opacity",aU.opacity],["visibility",aU.visibility],["display",aU.display],["frameSize",null===fU?"-":lU(fU)],["frameOpacity",DU.opacity],["frameVisibility",DU.visibility],["frameDisplay",DU.display],...(RU=UU.ownerDocument,[["adEndedAgo",JU()],["adRequestedAgo",WU()],["gate",zU()],["adVideo",tU()],["prerollLayer",HU(RU)]])].map((UU=>{let[jU,eU]=UU;return`${jU}=${eU}`})).join(" ")}`
    }

    function BU(UU) {
      const jU = UU.getBoundingClientRect();
      return 0 === jU.width || 0 === jU.height ? null : {
        x: jU.left + jU.width / 2,
        y: jU.top + jU.height / 2
      }
    }

    function ZU(UU, jU) {
      const eU = UU.getBoundingClientRect(),
        nU = jU.getBoundingClientRect();
      return Math.max(eU.left, nU.left) < Math.min(eU.right, nU.right) && Math.max(eU.top, nU.top) < Math.min(eU.bottom, nU.bottom)
    }

    function rU(UU, jU, eU, nU) {
      const FU = UU.getBoundingClientRect();
      return jU >= FU.left - nU && jU <= FU.right + nU && eU >= FU.top - nU && eU <= FU.bottom + nU
    }

    function YU(UU) {
      (0, FU.h)("leavecover", UU)
    }
    const IU = new Set;

    function GU() {
      IU.clear()
    }

    function hU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YU;
      const nU = UU.ownerDocument,
        FU = nU.defaultView;
      if (null === FU) return () => {};
      const OU = (UU, jU, FU, OU) => {
          if (null === UU) return;
          const pU = nU.getElementById("root"),
            KU = `${OU}.${oU(UU,pU)}`,
            TU = EU(UU, jU, pU, FU, OU);
          null === TU || IU.has(KU) || (IU.add(KU), eU(TU))
        },
        pU = eU => {
          const FU = UU.isConnected ? BU(UU) : null;
          null !== FU && OU(nU.elementFromPoint(FU.x, FU.y), UU, eU, jU)
        };
      let KU = null;
      const TU = UU => {
          KU = {
            x: UU.clientX,
            y: UU.clientY
          }
        },
        wU = "inventory" === jU || "chest" === jU,
        qU = (UU, jU, eU) => {
          const nU = BU(jU),
            FU = null !== nU && rU(UU, nU.x, nU.y, 0),
            pU = KU,
            TU = null !== pU && rU(jU, pU.x, pU.y, RU);
          ZU(UU, jU) && (FU || TU) && OU(UU, jU, "blurIframe", eU)
        };
      let uU = null;
      const AU = () => {
          uU = setTimeout((() => {
            uU = null;
            const eU = nU.activeElement;
            if ("IFRAME" !== (null === eU || void 0 === eU ? void 0 : eU.tagName) || !UU.isConnected) return;
            qU(eU, UU, jU);
            const FU = wU ? nU.querySelector(SU) : null;
            null !== FU && qU(eU, FU, "hotbar")
          }), 0)
        },
        lU = FU.requestAnimationFrame((() => {
          pU("open")
        })),
        JU = setTimeout((() => {
          pU("recheck")
        }), DU),
        WU = wU ? UU => {
          TU(UU);
          const jU = nU.querySelector(SU);
          null !== jU && rU(jU, UU.clientX, UU.clientY, 0) && OU(nU.elementFromPoint(UU.clientX, UU.clientY), jU, "pointerup" === UU.type ? "pointerup" : "pointerdown", "hotbar")
        } : TU;
      return FU.addEventListener("pointermove", TU, {
        capture: !0,
        passive: !0
      }), FU.addEventListener("pointerdown", WU, {
        capture: !0,
        passive: !0
      }), FU.addEventListener("pointerup", WU, {
        capture: !0,
        passive: !0
      }), FU.addEventListener("blur", AU), () => {
        FU.cancelAnimationFrame(lU), clearTimeout(JU), null !== uU && clearTimeout(uU), FU.removeEventListener("pointermove", TU, {
          capture: !0
        }), FU.removeEventListener("pointerdown", WU, {
          capture: !0
        }), FU.removeEventListener("pointerup", WU, {
          capture: !0
        }), FU.removeEventListener("blur", AU)
      }
    }

    function VU() {
      (0, nU.g)(((UU, jU) => hU(UU, jU)))
    }
  },
  7796: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      g: () => FU
    });
    let nU = null;

    function FU(UU) {
      nU = UU
    }

    function OU() {
      return nU
    }
  },
  7805: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => tU,
      h: () => uU,
      j: () => FU,
      k: () => AU,
      o: () => aU
    });
    var nU = eU(7813);
    const FU = "preroll",
      OU = "PrerollWaiting",
      pU = 1e4,
      KU = /click the play icon/i,
      TU = 200;
    let wU = 0,
      qU = null;

    function uU() {
      return {
        waiting: wU > 0,
        newest: qU
      }
    }

    function AU() {
      const UU = document.getElementById(FU);
      return null === UU ? null : lU(UU).filter(JU).map((UU => ({
        width: UU.clientWidth,
        height: UU.clientHeight,
        state: UU.ended ? "ended" : WU(UU) ? "playing" : "paused",
        playedS: UU.currentTime
      })))
    }

    function lU(UU) {
      const jU = [...UU.querySelectorAll("video")];
      for (const eU of UU.querySelectorAll("iframe")) {
        let UU = null;
        try {
          UU = eU.contentDocument
        } catch {}
        null !== UU && jU.push(...lU(UU))
      }
      return jU
    }

    function JU(UU) {
      return UU.clientWidth > 1 && UU.clientHeight > 1
    }

    function WU(UU) {
      return !UU.paused && UU.currentTime > 0
    }
    const aU = 6e4,
      zU = 1e3,
      fU = 5e3;

    function tU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU;
      const uU = document.getElementById(FU);
      if (null === uU) return UU(!0), () => {};
      const AU = {
        opened: null,
        shown: null
      };
      qU = AU;
      let tU = !1;
      const HU = UU => {
        tU || (tU = !0, AU.opened = {
          why: UU,
          at: performance.now()
        }, clearTimeout(iU), wU--, 0 === wU && uU.classList.remove(OU))
      };
      let DU = !1;
      const RU = jU => {
          if (DU) return;
          DU = !0, clearInterval(rU), clearTimeout(gU), ZU.disconnect(), cU.clear();
          for (const UU of GU) UU.removeEventListener("resize", IU);
          window.removeEventListener("orientationchange", IU), oU.abort();
          const eU = tU;
          HU(jU), "ended" !== jU && (eU && (AU.shown = {
            why: jU,
            at: performance.now()
          }), UU(!0))
        },
        LU = new WeakSet,
        SU = new WeakSet,
        cU = new Set,
        NU = UU => {
          ZU.observe(UU, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        XU = new WeakSet,
        oU = new AbortController,
        EU = UU => {
          if (DU) return;
          XU.has(UU) || (XU.add(UU), UU.addEventListener("load", (() => {
            EU(UU)
          }), {
            signal: oU.signal
          }));
          let jU = null;
          try {
            jU = UU.contentDocument
          } catch {}
          if (null !== jU && !cU.has(jU)) {
            cU.add(jU), NU(jU);
            for (const UU of jU.querySelectorAll("iframe")) EU(UU)
          }
        },
        BU = UU => {
          let jU = !1;
          for (const FU of UU) {
            var eU;
            "characterData" === FU.type && KU.test(null !== (eU = FU.target.textContent) && void 0 !== eU ? eU : "") && (jU = !0), "attributes" === FU.type && (null === FU.oldValue || FU.target.hasAttribute("autoplay") || LU.add(FU.target));
            for (const UU of FU.addedNodes) {
              var nU;
              if (KU.test(null !== (nU = UU.textContent) && void 0 !== nU ? nU : "") && (jU = !0), "IFRAME" === UU.nodeName) EU(UU);
              else if (UU.nodeType === Node.ELEMENT_NODE)
                for (const jU of UU.querySelectorAll("iframe")) EU(jU)
            }
          }
          jU && RU("clickToPlay")
        },
        ZU = new MutationObserver(BU);
      NU(uU);
      for (const nU of uU.querySelectorAll("iframe")) EU(nU);
      wU++, uU.classList.add(OU);
      const rU = setInterval((() => {
        if (BU(ZU.takeRecords()), !DU) {
          for (const UU of uU.querySelectorAll("iframe")) EU(UU);
          if ((0, nU.c)(uU)) RU("frame");
          else
            for (const UU of lU(uU))
              if (UU.autoplay ? SU.add(UU) : SU.has(UU) && LU.add(UU), JU(UU) && (WU(UU) || LU.has(UU) && !UU.autoplay)) return void RU("video")
        }
      }), TU);
      let YU = -1 / 0;
      const IU = () => {
          YU = Date.now()
        },
        GU = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const nU of GU) nU.addEventListener("resize", IU);
      window.addEventListener("orientationchange", IU);
      const hU = Date.now(),
        VU = hU + jU + fU,
        yU = () => {
          const jU = YU + zU - Date.now();
          jU > 0 && Date.now() < VU ? iU = setTimeout(yU, Math.min(jU, VU - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-hU)/1e3}s, letting it take clicks`), HU("bound"), UU(!1))
        };
      let iU = setTimeout(yU, jU);
      const gU = setTimeout((() => {
        RU("ended")
      }), Math.max(jU, eU));
      return () => {
        RU("ended")
      }
    }
  },
  7813: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      d: () => OU,
      h: () => nU
    });
    const nU = .05,
      FU = .25;

    function OU(UU, jU) {
      const eU = Number.parseFloat(jU.getComputedStyle(UU).opacity);
      return Number.isNaN(eU) ? 1 : eU
    }

    function pU(UU, jU, eU) {
      let nU = 1,
        FU = UU;
      for (; null !== FU;) nU *= OU(FU, eU), FU = FU === jU ? null : FU.parentElement;
      return nU
    }

    function KU(UU) {
      const jU = UU.ownerDocument.defaultView;
      if (null === jU) return !1;
      const eU = jU.innerWidth * jU.innerHeight * FU;
      for (const FU of UU.querySelectorAll("iframe")) {
        var OU;
        if (!(FU.clientWidth * FU.clientHeight < eU || !1 === (null === (OU = FU.checkVisibility) || void 0 === OU ? void 0 : OU.call(FU, {
            visibilityProperty: !0
          }))) && pU(FU, UU, jU) >= nU) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);