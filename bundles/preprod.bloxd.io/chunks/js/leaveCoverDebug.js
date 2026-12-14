export const id = 51;
export const ids = [51];
export const modules = {
  7102: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      HOTBAR_SELECTOR: () => XT,
      POINTER_MARGIN_PX: () => fT,
      RECHECK_MS: () => uT,
      iframeHost: () => lT,
      isNear: () => iT,
      leaveCoverLine: () => eT,
      overlaps: () => ET,
      resetLeaveCoverDebugForTest: () => jT,
      startLeaveCoverDebug: () => qT,
      startLeaveCoverProbe: () => PT,
      whereIs: () => gT
    });
    var dT = NT(7109),
      yT = NT(1608),
      rT = NT(7117),
      xT = NT(2211);
    const YT = 80;

    function GT(TT) {
      const wT = TT.trim().replace(/[\s=]+/g, ".").slice(0, YT);
      return "" === wT ? "-" : wT
    }

    function oT(TT) {
      const wT = Number.parseFloat(TT.opacity);
      return Number.isNaN(wT) ? 1 : wT
    }

    function VT(TT, wT) {
      return String(Number(TT.toFixed(wT)))
    }
    const hT = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function mT(TT, wT) {
      const NT = wT.getComputedStyle(TT);
      let dT = oT(NT);
      for (let yT = TT.parentElement; null !== yT; yT = yT.parentElement) dT *= oT(wT.getComputedStyle(yT));
      return {
        opacity: `${GT(NT.opacity)}/${VT(dT,2)}`,
        visibility: GT(NT.visibility),
        display: GT(NT.display)
      }
    }

    function WT(TT) {
      const wT = TT.getBoundingClientRect();
      return `${Math.round(wT.width)}x${Math.round(wT.height)}`
    }

    function BT() {
      if ((0, xT.f)()) return "showing";
      const TT = (0, xT.d)();
      return null === TT ? "-" : RT(TT.endedAt)
    }

    function FT() {
      const TT = (0, xT.p)();
      return null === TT ? "-" : VT(TT / 1e3, 1)
    }

    function RT(TT) {
      return VT(Math.max(0, performance.now() - TT) / 1e3, 1)
    }

    function ST() {
      const {
        waiting: TT,
        newest: wT
      } = (0, rT.h)();
      if (TT) return "waiting";
      if (null === wT || null === wT.opened) return "-";
      const NT = `${wT.opened.why}.${RT(wT.opened.at)}`;
      return null === wT.shown ? NT : `${NT}>${wT.shown.why}.${RT(wT.shown.at)}`
    }
    const AT = 3;

    function DT() {
      const TT = (0, rT.o)();
      if (null === TT) return "-";
      if (0 === TT.length) return "none";
      const wT = TT.slice(0, AT).map((TT => `${TT.width}x${TT.height}.${TT.state}.${VT(TT.playedS,1)}`)),
        NT = TT.length - wT.length;
      return wT.join("+") + (NT > 0 ? `+${NT}more` : "")
    }

    function MT(TT) {
      const wT = TT.getElementById(rT.k),
        NT = TT.defaultView;
      if (null === wT || null === NT) return "-";
      const dT = mT(wT, NT),
        yT = GT(NT.getComputedStyle(wT).pointerEvents || "auto"),
        xT = wT.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${WT(wT)}.${dT.display}.${dT.visibility}.${dT.opacity}.${yT}${xT}`
    }
    const uT = 2e3,
      fT = 32,
      kT = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      XT = ".HotBarContainer",
      UT = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function lT(TT, wT) {
      const NT = TT.getAttribute("src");
      if (null === NT || "" === NT.trim()) return "none";
      try {
        const TT = new URL(NT, wT);
        return "http:" === TT.protocol || "https:" === TT.protocol ? TT.hostname : TT.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function bT(TT) {
      const wT = TT.closest(`#${rT.k}`);
      return null === wT ? "no" : wT === TT ? "self" : "inside"
    }

    function gT(TT, wT) {
      return null !== TT.closest(kT) ? "banner" : null !== wT && wT.contains(TT) ? "app" : "body"
    }

    function eT(TT, wT, NT, dT, yT) {
      var rT, xT, YT;
      if (null === TT || function(TT, wT, NT) {
          return TT === wT || wT.contains(TT) || "hotbar" === NT && null !== TT.closest(UT)
        }(TT, wT, yT)) return null;
      const oT = TT.ownerDocument.defaultView,
        VT = null === oT || void 0 === oT ? void 0 : oT.getComputedStyle(TT),
        RT = null === oT ? hT : mT(TT, oT),
        AT = "IFRAME" === TT.tagName ? TT : TT.contains(wT) ? null : TT.querySelector("iframe"),
        uT = null === AT || null === oT ? hT : mT(AT, oT);
      var fT;
      return `${yT} covered ${[["trigger",dT],["where",gT(TT,NT)],["tag",TT.tagName.toLowerCase()],["id",GT(TT.id)],["class",GT(null!==(rT=TT.getAttribute("class"))&&void 0!==rT?rT:"")],["z",GT(null!==(xT=null===VT||void 0===VT?void 0:VT.zIndex)&&void 0!==xT?xT:"")],["position",GT(null!==(YT=null===VT||void 0===VT?void 0:VT.position)&&void 0!==YT?YT:"")],["size",WT(TT)],["iframe",null===AT?"-":GT(lT(AT,TT.ownerDocument.baseURI))],["preroll",bT(TT)],["opacity",RT.opacity],["visibility",RT.visibility],["display",RT.display],["frameSize",null===AT?"-":WT(AT)],["frameOpacity",uT.opacity],["frameVisibility",uT.visibility],["frameDisplay",uT.display],...(fT=TT.ownerDocument,[["adEndedAgo",BT()],["adRequestedAgo",FT()],["gate",ST()],["adVideo",DT()],["prerollLayer",MT(fT)]])].map((TT=>{let[wT,NT]=TT;return`${wT}=${NT}`})).join(" ")}`
    }

    function LT(TT) {
      const wT = TT.getBoundingClientRect();
      return 0 === wT.width || 0 === wT.height ? null : {
        x: wT.left + wT.width / 2,
        y: wT.top + wT.height / 2
      }
    }

    function ET(TT, wT) {
      const NT = TT.getBoundingClientRect(),
        dT = wT.getBoundingClientRect();
      return Math.max(NT.left, dT.left) < Math.min(NT.right, dT.right) && Math.max(NT.top, dT.top) < Math.min(NT.bottom, dT.bottom)
    }

    function iT(TT, wT, NT, dT) {
      const yT = TT.getBoundingClientRect();
      return wT >= yT.left - dT && wT <= yT.right + dT && NT >= yT.top - dT && NT <= yT.bottom + dT
    }

    function cT(TT) {
      (0, yT.h)("leavecover", TT)
    }
    const KT = new Set;

    function jT() {
      KT.clear()
    }

    function PT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cT;
      const dT = TT.ownerDocument,
        yT = dT.defaultView;
      if (null === yT) return () => {};
      const rT = (TT, wT, yT, rT) => {
          if (null === TT) return;
          const xT = dT.getElementById("root"),
            YT = `${rT}.${gT(TT,xT)}`,
            GT = eT(TT, wT, xT, yT, rT);
          null === GT || KT.has(YT) || (KT.add(YT), NT(GT))
        },
        xT = NT => {
          const yT = TT.isConnected ? LT(TT) : null;
          null !== yT && rT(dT.elementFromPoint(yT.x, yT.y), TT, NT, wT)
        };
      let YT = null;
      const GT = TT => {
          YT = {
            x: TT.clientX,
            y: TT.clientY
          }
        },
        oT = "inventory" === wT || "chest" === wT,
        VT = (TT, wT, NT) => {
          const dT = LT(wT),
            yT = null !== dT && iT(TT, dT.x, dT.y, 0),
            xT = YT,
            GT = null !== xT && iT(wT, xT.x, xT.y, fT);
          ET(TT, wT) && (yT || GT) && rT(TT, wT, "blurIframe", NT)
        };
      let hT = null;
      const mT = () => {
          hT = setTimeout((() => {
            hT = null;
            const NT = dT.activeElement;
            if ("IFRAME" !== (null === NT || void 0 === NT ? void 0 : NT.tagName) || !TT.isConnected) return;
            VT(NT, TT, wT);
            const yT = oT ? dT.querySelector(XT) : null;
            null !== yT && VT(NT, yT, "hotbar")
          }), 0)
        },
        WT = yT.requestAnimationFrame((() => {
          xT("open")
        })),
        BT = setTimeout((() => {
          xT("recheck")
        }), uT),
        FT = oT ? TT => {
          GT(TT);
          const wT = dT.querySelector(XT);
          null !== wT && iT(wT, TT.clientX, TT.clientY, 0) && rT(dT.elementFromPoint(TT.clientX, TT.clientY), wT, "pointerup" === TT.type ? "pointerup" : "pointerdown", "hotbar")
        } : GT;
      return yT.addEventListener("pointermove", GT, {
        capture: !0,
        passive: !0
      }), yT.addEventListener("pointerdown", FT, {
        capture: !0,
        passive: !0
      }), yT.addEventListener("pointerup", FT, {
        capture: !0,
        passive: !0
      }), yT.addEventListener("blur", mT), () => {
        yT.cancelAnimationFrame(WT), clearTimeout(BT), null !== hT && clearTimeout(hT), yT.removeEventListener("pointermove", GT, {
          capture: !0
        }), yT.removeEventListener("pointerdown", FT, {
          capture: !0
        }), yT.removeEventListener("pointerup", FT, {
          capture: !0
        }), yT.removeEventListener("blur", mT)
      }
    }

    function qT() {
      (0, dT.g)(((TT, wT) => PT(TT, wT)))
    }
  },
  7109: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      g: () => yT
    });
    let dT = null;

    function yT(TT) {
      dT = TT
    }

    function rT() {
      return dT
    }
  },
  7117: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => DT,
      h: () => hT,
      k: () => yT,
      o: () => mT,
      s: () => RT
    });
    var dT = NT(7125);
    const yT = "preroll",
      rT = "PrerollWaiting",
      xT = 1e4,
      YT = /click the play icon/i,
      GT = 200;
    let oT = 0,
      VT = null;

    function hT() {
      return {
        waiting: oT > 0,
        newest: VT
      }
    }

    function mT() {
      const TT = document.getElementById(yT);
      return null === TT ? null : WT(TT).filter(BT).map((TT => ({
        width: TT.clientWidth,
        height: TT.clientHeight,
        state: TT.ended ? "ended" : FT(TT) ? "playing" : "paused",
        playedS: TT.currentTime
      })))
    }

    function WT(TT) {
      const wT = [...TT.querySelectorAll("video")];
      for (const NT of TT.querySelectorAll("iframe")) {
        let TT = null;
        try {
          TT = NT.contentDocument
        } catch {}
        null !== TT && wT.push(...WT(TT))
      }
      return wT
    }

    function BT(TT) {
      return TT.clientWidth > 1 && TT.clientHeight > 1
    }

    function FT(TT) {
      return !TT.paused && TT.currentTime > 0
    }
    const RT = 6e4,
      ST = 1e3,
      AT = 5e3;

    function DT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RT;
      const hT = document.getElementById(yT);
      if (null === hT) return TT(!0), () => {};
      const mT = {
        opened: null,
        shown: null
      };
      VT = mT;
      let DT = !1;
      const MT = TT => {
        DT || (DT = !0, mT.opened = {
          why: TT,
          at: performance.now()
        }, clearTimeout(sT), oT--, 0 === oT && hT.classList.remove(rT))
      };
      let uT = !1;
      const fT = wT => {
          if (uT) return;
          uT = !0, clearInterval(iT), clearTimeout(aT), ET.disconnect(), UT.clear();
          for (const TT of jT) TT.removeEventListener("resize", KT);
          window.removeEventListener("orientationchange", KT), gT.abort();
          const NT = DT;
          MT(wT), "ended" !== wT && (NT && (mT.shown = {
            why: wT,
            at: performance.now()
          }), TT(!0))
        },
        kT = new WeakSet,
        XT = new WeakSet,
        UT = new Set,
        lT = TT => {
          ET.observe(TT, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        bT = new WeakSet,
        gT = new AbortController,
        eT = TT => {
          if (uT) return;
          bT.has(TT) || (bT.add(TT), TT.addEventListener("load", (() => {
            eT(TT)
          }), {
            signal: gT.signal
          }));
          let wT = null;
          try {
            wT = TT.contentDocument
          } catch {}
          if (null !== wT && !UT.has(wT)) {
            UT.add(wT), lT(wT);
            for (const TT of wT.querySelectorAll("iframe")) eT(TT)
          }
        },
        LT = TT => {
          let wT = !1;
          for (const yT of TT) {
            var NT;
            "characterData" === yT.type && YT.test(null !== (NT = yT.target.textContent) && void 0 !== NT ? NT : "") && (wT = !0), "attributes" === yT.type && (null === yT.oldValue || yT.target.hasAttribute("autoplay") || kT.add(yT.target));
            for (const TT of yT.addedNodes) {
              var dT;
              if (YT.test(null !== (dT = TT.textContent) && void 0 !== dT ? dT : "") && (wT = !0), "IFRAME" === TT.nodeName) eT(TT);
              else if (TT.nodeType === Node.ELEMENT_NODE)
                for (const wT of TT.querySelectorAll("iframe")) eT(wT)
            }
          }
          wT && fT("clickToPlay")
        },
        ET = new MutationObserver(LT);
      lT(hT);
      for (const dT of hT.querySelectorAll("iframe")) eT(dT);
      oT++, hT.classList.add(rT);
      const iT = setInterval((() => {
        if (LT(ET.takeRecords()), !uT) {
          for (const TT of hT.querySelectorAll("iframe")) eT(TT);
          if ((0, dT.c)(hT)) fT("frame");
          else
            for (const TT of WT(hT))
              if (TT.autoplay ? XT.add(TT) : XT.has(TT) && kT.add(TT), BT(TT) && (FT(TT) || kT.has(TT) && !TT.autoplay)) return void fT("video")
        }
      }), GT);
      let cT = -1 / 0;
      const KT = () => {
          cT = Date.now()
        },
        jT = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const dT of jT) dT.addEventListener("resize", KT);
      window.addEventListener("orientationchange", KT);
      const PT = Date.now(),
        qT = PT + wT + AT,
        zT = () => {
          const wT = cT + ST - Date.now();
          wT > 0 && Date.now() < qT ? sT = setTimeout(zT, Math.min(wT, qT - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-PT)/1e3}s, letting it take clicks`), MT("bound"), TT(!1))
        };
      let sT = setTimeout(zT, wT);
      const aT = setTimeout((() => {
        fT("ended")
      }), Math.max(wT, NT));
      return () => {
        fT("ended")
      }
    }
  },
  7125: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT,
      d: () => rT,
      h: () => dT
    });
    const dT = .05,
      yT = .25;

    function rT(TT, wT) {
      const NT = Number.parseFloat(wT.getComputedStyle(TT).opacity);
      return Number.isNaN(NT) ? 1 : NT
    }

    function xT(TT, wT, NT) {
      let dT = 1,
        yT = TT;
      for (; null !== yT;) dT *= rT(yT, NT), yT = yT === wT ? null : yT.parentElement;
      return dT
    }

    function YT(TT) {
      const wT = TT.ownerDocument.defaultView;
      if (null === wT) return !1;
      const NT = wT.innerWidth * wT.innerHeight * yT;
      for (const yT of TT.querySelectorAll("iframe")) {
        var rT;
        if (!(yT.clientWidth * yT.clientHeight < NT || !1 === (null === (rT = yT.checkVisibility) || void 0 === rT ? void 0 : rT.call(yT, {
            visibilityProperty: !0
          }))) && xT(yT, TT, wT) >= dT) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);