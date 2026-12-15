export const id = 54;
export const ids = [54];
export const modules = {
  7373: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      HOTBAR_SELECTOR: () => ID,
      POINTER_MARGIN_PX: () => nD,
      RECHECK_MS: () => fD,
      iframeHost: () => CD,
      isNear: () => mD,
      leaveCoverLine: () => bD,
      overlaps: () => iD,
      resetLeaveCoverDebugForTest: () => YD,
      startLeaveCoverDebug: () => ND,
      startLeaveCoverProbe: () => MD,
      whereIs: () => VD
    });
    var kD = FD(7380),
      sD = FD(1633),
      UD = FD(7384),
      xD = FD(2466);
    const dD = 80;

    function uD(DD) {
      const JD = DD.trim().replace(/[\s=]+/g, ".").slice(0, dD);
      return "" === JD ? "-" : JD
    }

    function pD(DD) {
      const JD = Number.parseFloat(DD.opacity);
      return Number.isNaN(JD) ? 1 : JD
    }

    function zD(DD, JD) {
      return String(Number(DD.toFixed(JD)))
    }
    const jD = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function tD(DD, JD) {
      const FD = JD.getComputedStyle(DD);
      let kD = pD(FD);
      for (let sD = DD.parentElement; null !== sD; sD = sD.parentElement) kD *= pD(JD.getComputedStyle(sD));
      return {
        opacity: `${uD(FD.opacity)}/${zD(kD,2)}`,
        visibility: uD(FD.visibility),
        display: uD(FD.display)
      }
    }

    function eD(DD) {
      const JD = DD.getBoundingClientRect();
      return `${Math.round(JD.width)}x${Math.round(JD.height)}`
    }

    function yD() {
      if ((0, xD.h)()) return "showing";
      const DD = (0, xD.e)();
      return null === DD ? "-" : rD(DD.endedAt)
    }

    function hD() {
      const DD = (0, xD.q)();
      return null === DD ? "-" : zD(DD / 1e3, 1)
    }

    function rD(DD) {
      return zD(Math.max(0, performance.now() - DD) / 1e3, 1)
    }

    function GD() {
      const {
        waiting: DD,
        newest: JD
      } = (0, UD.e)();
      if (DD) return "waiting";
      if (null === JD || null === JD.opened) return "-";
      const FD = `${JD.opened.why}.${rD(JD.opened.at)}`;
      return null === JD.shown ? FD : `${FD}>${JD.shown.why}.${rD(JD.shown.at)}`
    }
    const BD = 3;

    function LD() {
      const DD = (0, UD.i)();
      if (null === DD) return "-";
      if (0 === DD.length) return "none";
      const JD = DD.slice(0, BD).map((DD => `${DD.width}x${DD.height}.${DD.state}.${zD(DD.playedS,1)}`)),
        FD = DD.length - JD.length;
      return JD.join("+") + (FD > 0 ? `+${FD}more` : "")
    }

    function SD(DD) {
      const JD = DD.getElementById(UD.h),
        FD = DD.defaultView;
      if (null === JD || null === FD) return "-";
      const kD = tD(JD, FD),
        sD = uD(FD.getComputedStyle(JD).pointerEvents || "auto"),
        xD = JD.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${eD(JD)}.${kD.display}.${kD.visibility}.${kD.opacity}.${sD}${xD}`
    }
    const fD = 2e3,
      nD = 32,
      qD = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      ID = ".HotBarContainer",
      cD = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function CD(DD, JD) {
      const FD = DD.getAttribute("src");
      if (null === FD || "" === FD.trim()) return "none";
      try {
        const DD = new URL(FD, JD);
        return "http:" === DD.protocol || "https:" === DD.protocol ? DD.hostname : DD.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function ZD(DD) {
      const JD = DD.closest(`#${UD.h}`);
      return null === JD ? "no" : JD === DD ? "self" : "inside"
    }

    function VD(DD, JD) {
      return null !== DD.closest(qD) ? "banner" : null !== JD && JD.contains(DD) ? "app" : "body"
    }

    function bD(DD, JD, FD, kD, sD) {
      var UD, xD, dD;
      if (null === DD || function(DD, JD, FD) {
          return DD === JD || JD.contains(DD) || "hotbar" === FD && null !== DD.closest(cD)
        }(DD, JD, sD)) return null;
      const pD = DD.ownerDocument.defaultView,
        zD = null === pD || void 0 === pD ? void 0 : pD.getComputedStyle(DD),
        rD = null === pD ? jD : tD(DD, pD),
        BD = "IFRAME" === DD.tagName ? DD : DD.contains(JD) ? null : DD.querySelector("iframe"),
        fD = null === BD || null === pD ? jD : tD(BD, pD);
      var nD;
      return `${sD} covered ${[["trigger",kD],["where",VD(DD,FD)],["tag",DD.tagName.toLowerCase()],["id",uD(DD.id)],["class",uD(null!==(UD=DD.getAttribute("class"))&&void 0!==UD?UD:"")],["z",uD(null!==(xD=null===zD||void 0===zD?void 0:zD.zIndex)&&void 0!==xD?xD:"")],["position",uD(null!==(dD=null===zD||void 0===zD?void 0:zD.position)&&void 0!==dD?dD:"")],["size",eD(DD)],["iframe",null===BD?"-":uD(CD(BD,DD.ownerDocument.baseURI))],["preroll",ZD(DD)],["opacity",rD.opacity],["visibility",rD.visibility],["display",rD.display],["frameSize",null===BD?"-":eD(BD)],["frameOpacity",fD.opacity],["frameVisibility",fD.visibility],["frameDisplay",fD.display],...(nD=DD.ownerDocument,[["adEndedAgo",yD()],["adRequestedAgo",hD()],["gate",GD()],["adVideo",LD()],["prerollLayer",SD(nD)]])].map((DD=>{let[JD,FD]=DD;return`${JD}=${FD}`})).join(" ")}`
    }

    function TD(DD) {
      const JD = DD.getBoundingClientRect();
      return 0 === JD.width || 0 === JD.height ? null : {
        x: JD.left + JD.width / 2,
        y: JD.top + JD.height / 2
      }
    }

    function iD(DD, JD) {
      const FD = DD.getBoundingClientRect(),
        kD = JD.getBoundingClientRect();
      return Math.max(FD.left, kD.left) < Math.min(FD.right, kD.right) && Math.max(FD.top, kD.top) < Math.min(FD.bottom, kD.bottom)
    }

    function mD(DD, JD, FD, kD) {
      const sD = DD.getBoundingClientRect();
      return JD >= sD.left - kD && JD <= sD.right + kD && FD >= sD.top - kD && FD <= sD.bottom + kD
    }

    function KD(DD) {
      (0, sD.h)("leavecover", DD)
    }
    const ED = new Set;

    function YD() {
      ED.clear()
    }

    function MD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KD;
      const kD = DD.ownerDocument,
        sD = kD.defaultView;
      if (null === sD) return () => {};
      const UD = (DD, JD, sD, UD) => {
          if (null === DD) return;
          const xD = kD.getElementById("root"),
            dD = `${UD}.${VD(DD,xD)}`,
            uD = bD(DD, JD, xD, sD, UD);
          null === uD || ED.has(dD) || (ED.add(dD), FD(uD))
        },
        xD = FD => {
          const sD = DD.isConnected ? TD(DD) : null;
          null !== sD && UD(kD.elementFromPoint(sD.x, sD.y), DD, FD, JD)
        };
      let dD = null;
      const uD = DD => {
          dD = {
            x: DD.clientX,
            y: DD.clientY
          }
        },
        pD = "inventory" === JD || "chest" === JD,
        zD = (DD, JD, FD) => {
          const kD = TD(JD),
            sD = null !== kD && mD(DD, kD.x, kD.y, 0),
            xD = dD,
            uD = null !== xD && mD(JD, xD.x, xD.y, nD);
          iD(DD, JD) && (sD || uD) && UD(DD, JD, "blurIframe", FD)
        };
      let jD = null;
      const tD = () => {
          jD = setTimeout((() => {
            jD = null;
            const FD = kD.activeElement;
            if ("IFRAME" !== (null === FD || void 0 === FD ? void 0 : FD.tagName) || !DD.isConnected) return;
            zD(FD, DD, JD);
            const sD = pD ? kD.querySelector(ID) : null;
            null !== sD && zD(FD, sD, "hotbar")
          }), 0)
        },
        eD = sD.requestAnimationFrame((() => {
          xD("open")
        })),
        yD = setTimeout((() => {
          xD("recheck")
        }), fD),
        hD = pD ? DD => {
          uD(DD);
          const JD = kD.querySelector(ID);
          null !== JD && mD(JD, DD.clientX, DD.clientY, 0) && UD(kD.elementFromPoint(DD.clientX, DD.clientY), JD, "pointerup" === DD.type ? "pointerup" : "pointerdown", "hotbar")
        } : uD;
      return sD.addEventListener("pointermove", uD, {
        capture: !0,
        passive: !0
      }), sD.addEventListener("pointerdown", hD, {
        capture: !0,
        passive: !0
      }), sD.addEventListener("pointerup", hD, {
        capture: !0,
        passive: !0
      }), sD.addEventListener("blur", tD), () => {
        sD.cancelAnimationFrame(eD), clearTimeout(yD), null !== jD && clearTimeout(jD), sD.removeEventListener("pointermove", uD, {
          capture: !0
        }), sD.removeEventListener("pointerdown", hD, {
          capture: !0
        }), sD.removeEventListener("pointerup", hD, {
          capture: !0
        }), sD.removeEventListener("blur", tD)
      }
    }

    function ND() {
      (0, kD.e)(((DD, JD) => MD(DD, JD)))
    }
  },
  7380: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      e: () => sD
    });
    let kD = null;

    function sD(DD) {
      kD = DD
    }

    function UD() {
      return kD
    }
  },
  7384: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => LD,
      e: () => jD,
      h: () => sD,
      i: () => tD,
      k: () => rD
    });
    var kD = FD(7392);
    const sD = "preroll",
      UD = "PrerollWaiting",
      xD = 1e4,
      dD = /click the play icon/i,
      uD = 200;
    let pD = 0,
      zD = null;

    function jD() {
      return {
        waiting: pD > 0,
        newest: zD
      }
    }

    function tD() {
      const DD = document.getElementById(sD);
      return null === DD ? null : eD(DD).filter(yD).map((DD => ({
        width: DD.clientWidth,
        height: DD.clientHeight,
        state: DD.ended ? "ended" : hD(DD) ? "playing" : "paused",
        playedS: DD.currentTime
      })))
    }

    function eD(DD) {
      const JD = [...DD.querySelectorAll("video")];
      for (const FD of DD.querySelectorAll("iframe")) {
        let DD = null;
        try {
          DD = FD.contentDocument
        } catch {}
        null !== DD && JD.push(...eD(DD))
      }
      return JD
    }

    function yD(DD) {
      return DD.clientWidth > 1 && DD.clientHeight > 1
    }

    function hD(DD) {
      return !DD.paused && DD.currentTime > 0
    }
    const rD = 6e4,
      GD = 1e3,
      BD = 5e3;

    function LD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rD;
      const jD = document.getElementById(sD);
      if (null === jD) return DD(!0), () => {};
      const tD = {
        opened: null,
        shown: null
      };
      zD = tD;
      let LD = !1;
      const SD = DD => {
        LD || (LD = !0, tD.opened = {
          why: DD,
          at: performance.now()
        }, clearTimeout(RD), pD--, 0 === pD && jD.classList.remove(UD))
      };
      let fD = !1;
      const nD = JD => {
          if (fD) return;
          fD = !0, clearInterval(mD), clearTimeout(HD), iD.disconnect(), cD.clear();
          for (const DD of YD) DD.removeEventListener("resize", ED);
          window.removeEventListener("orientationchange", ED), VD.abort();
          const FD = LD;
          SD(JD), "ended" !== JD && (FD && (tD.shown = {
            why: JD,
            at: performance.now()
          }), DD(!0))
        },
        qD = new WeakSet,
        ID = new WeakSet,
        cD = new Set,
        CD = DD => {
          iD.observe(DD, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ZD = new WeakSet,
        VD = new AbortController,
        bD = DD => {
          if (fD) return;
          ZD.has(DD) || (ZD.add(DD), DD.addEventListener("load", (() => {
            bD(DD)
          }), {
            signal: VD.signal
          }));
          let JD = null;
          try {
            JD = DD.contentDocument
          } catch {}
          if (null !== JD && !cD.has(JD)) {
            cD.add(JD), CD(JD);
            for (const DD of JD.querySelectorAll("iframe")) bD(DD)
          }
        },
        TD = DD => {
          let JD = !1;
          for (const sD of DD) {
            var FD;
            "characterData" === sD.type && dD.test(null !== (FD = sD.target.textContent) && void 0 !== FD ? FD : "") && (JD = !0), "attributes" === sD.type && (null === sD.oldValue || sD.target.hasAttribute("autoplay") || qD.add(sD.target));
            for (const DD of sD.addedNodes) {
              var kD;
              if (dD.test(null !== (kD = DD.textContent) && void 0 !== kD ? kD : "") && (JD = !0), "IFRAME" === DD.nodeName) bD(DD);
              else if (DD.nodeType === Node.ELEMENT_NODE)
                for (const JD of DD.querySelectorAll("iframe")) bD(JD)
            }
          }
          JD && nD("clickToPlay")
        },
        iD = new MutationObserver(TD);
      CD(jD);
      for (const kD of jD.querySelectorAll("iframe")) bD(kD);
      pD++, jD.classList.add(UD);
      const mD = setInterval((() => {
        if (TD(iD.takeRecords()), !fD) {
          for (const DD of jD.querySelectorAll("iframe")) bD(DD);
          if ((0, kD.d)(jD)) nD("frame");
          else
            for (const DD of eD(jD))
              if (DD.autoplay ? ID.add(DD) : ID.has(DD) && qD.add(DD), yD(DD) && (hD(DD) || qD.has(DD) && !DD.autoplay)) return void nD("video")
        }
      }), uD);
      let KD = -1 / 0;
      const ED = () => {
          KD = Date.now()
        },
        YD = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const kD of YD) kD.addEventListener("resize", ED);
      window.addEventListener("orientationchange", ED);
      const MD = Date.now(),
        ND = MD + JD + BD,
        aD = () => {
          const JD = KD + GD - Date.now();
          JD > 0 && Date.now() < ND ? RD = setTimeout(aD, Math.min(JD, ND - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-MD)/1e3}s, letting it take clicks`), SD("bound"), DD(!1))
        };
      let RD = setTimeout(aD, JD);
      const HD = setTimeout((() => {
        nD("ended")
      }), Math.max(JD, FD));
      return () => {
        nD("ended")
      }
    }
  },
  7392: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      e: () => UD,
      g: () => kD
    });
    const kD = .05,
      sD = .25;

    function UD(DD, JD) {
      const FD = Number.parseFloat(JD.getComputedStyle(DD).opacity);
      return Number.isNaN(FD) ? 1 : FD
    }

    function xD(DD, JD, FD) {
      let kD = 1,
        sD = DD;
      for (; null !== sD;) kD *= UD(sD, FD), sD = sD === JD ? null : sD.parentElement;
      return kD
    }

    function dD(DD) {
      const JD = DD.ownerDocument.defaultView;
      if (null === JD) return !1;
      const FD = JD.innerWidth * JD.innerHeight * sD;
      for (const sD of DD.querySelectorAll("iframe")) {
        var UD;
        if (!(sD.clientWidth * sD.clientHeight < FD || !1 === (null === (UD = sD.checkVisibility) || void 0 === UD ? void 0 : UD.call(sD, {
            visibilityProperty: !0
          }))) && xD(sD, DD, JD) >= kD) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);