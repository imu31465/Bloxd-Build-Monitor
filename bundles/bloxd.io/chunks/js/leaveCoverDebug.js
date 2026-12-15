export const id = 51;
export const ids = [51];
export const modules = {
  7108: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      HOTBAR_SELECTOR: () => GO,
      POINTER_MARGIN_PX: () => FO,
      RECHECK_MS: () => cO,
      iframeHost: () => vO,
      isNear: () => oO,
      leaveCoverLine: () => mO,
      overlaps: () => sO,
      resetLeaveCoverDebugForTest: () => TO,
      startLeaveCoverDebug: () => qO,
      startLeaveCoverProbe: () => uO,
      whereIs: () => pO
    });
    var kO = EO(7114),
      LO = EO(1527),
      zO = EO(7116),
      nO = EO(2131);
    const dO = 80;

    function BO(OO) {
      const yO = OO.trim().replace(/[\s=]+/g, ".").slice(0, dO);
      return "" === yO ? "-" : yO
    }

    function HO(OO) {
      const yO = Number.parseFloat(OO.opacity);
      return Number.isNaN(yO) ? 1 : yO
    }

    function QO(OO, yO) {
      return String(Number(OO.toFixed(yO)))
    }
    const hO = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function VO(OO, yO) {
      const EO = yO.getComputedStyle(OO);
      let kO = HO(EO);
      for (let LO = OO.parentElement; null !== LO; LO = LO.parentElement) kO *= HO(yO.getComputedStyle(LO));
      return {
        opacity: `${BO(EO.opacity)}/${QO(kO,2)}`,
        visibility: BO(EO.visibility),
        display: BO(EO.display)
      }
    }

    function tO(OO) {
      const yO = OO.getBoundingClientRect();
      return `${Math.round(yO.width)}x${Math.round(yO.height)}`
    }

    function gO() {
      if ((0, nO.d)()) return "showing";
      const OO = (0, nO.c)();
      return null === OO ? "-" : bO(OO.endedAt)
    }

    function wO() {
      const OO = (0, nO.o)();
      return null === OO ? "-" : QO(OO / 1e3, 1)
    }

    function bO(OO) {
      return QO(Math.max(0, performance.now() - OO) / 1e3, 1)
    }

    function DO() {
      const {
        waiting: OO,
        newest: yO
      } = (0, zO.g)();
      if (OO) return "waiting";
      if (null === yO || null === yO.opened) return "-";
      const EO = `${yO.opened.why}.${bO(yO.opened.at)}`;
      return null === yO.shown ? EO : `${EO}>${yO.shown.why}.${bO(yO.shown.at)}`
    }
    const UO = 3;

    function RO() {
      const OO = (0, zO.n)();
      if (null === OO) return "-";
      if (0 === OO.length) return "none";
      const yO = OO.slice(0, UO).map((OO => `${OO.width}x${OO.height}.${OO.state}.${QO(OO.playedS,1)}`)),
        EO = OO.length - yO.length;
      return yO.join("+") + (EO > 0 ? `+${EO}more` : "")
    }

    function KO(OO) {
      const yO = OO.getElementById(zO.j),
        EO = OO.defaultView;
      if (null === yO || null === EO) return "-";
      const kO = VO(yO, EO),
        LO = BO(EO.getComputedStyle(yO).pointerEvents || "auto"),
        nO = yO.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${tO(yO)}.${kO.display}.${kO.visibility}.${kO.opacity}.${LO}${nO}`
    }
    const cO = 2e3,
      FO = 32,
      fO = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      GO = ".HotBarContainer",
      ZO = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function vO(OO, yO) {
      const EO = OO.getAttribute("src");
      if (null === EO || "" === EO.trim()) return "none";
      try {
        const OO = new URL(EO, yO);
        return "http:" === OO.protocol || "https:" === OO.protocol ? OO.hostname : OO.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function JO(OO) {
      const yO = OO.closest(`#${zO.j}`);
      return null === yO ? "no" : yO === OO ? "self" : "inside"
    }

    function pO(OO, yO) {
      return null !== OO.closest(fO) ? "banner" : null !== yO && yO.contains(OO) ? "app" : "body"
    }

    function mO(OO, yO, EO, kO, LO) {
      var zO, nO, dO;
      if (null === OO || function(OO, yO, EO) {
          return OO === yO || yO.contains(OO) || "hotbar" === EO && null !== OO.closest(ZO)
        }(OO, yO, LO)) return null;
      const HO = OO.ownerDocument.defaultView,
        QO = null === HO || void 0 === HO ? void 0 : HO.getComputedStyle(OO),
        bO = null === HO ? hO : VO(OO, HO),
        UO = "IFRAME" === OO.tagName ? OO : OO.contains(yO) ? null : OO.querySelector("iframe"),
        cO = null === UO || null === HO ? hO : VO(UO, HO);
      var FO;
      return `${LO} covered ${[["trigger",kO],["where",pO(OO,EO)],["tag",OO.tagName.toLowerCase()],["id",BO(OO.id)],["class",BO(null!==(zO=OO.getAttribute("class"))&&void 0!==zO?zO:"")],["z",BO(null!==(nO=null===QO||void 0===QO?void 0:QO.zIndex)&&void 0!==nO?nO:"")],["position",BO(null!==(dO=null===QO||void 0===QO?void 0:QO.position)&&void 0!==dO?dO:"")],["size",tO(OO)],["iframe",null===UO?"-":BO(vO(UO,OO.ownerDocument.baseURI))],["preroll",JO(OO)],["opacity",bO.opacity],["visibility",bO.visibility],["display",bO.display],["frameSize",null===UO?"-":tO(UO)],["frameOpacity",cO.opacity],["frameVisibility",cO.visibility],["frameDisplay",cO.display],...(FO=OO.ownerDocument,[["adEndedAgo",gO()],["adRequestedAgo",wO()],["gate",DO()],["adVideo",RO()],["prerollLayer",KO(FO)]])].map((OO=>{let[yO,EO]=OO;return`${yO}=${EO}`})).join(" ")}`
    }

    function jO(OO) {
      const yO = OO.getBoundingClientRect();
      return 0 === yO.width || 0 === yO.height ? null : {
        x: yO.left + yO.width / 2,
        y: yO.top + yO.height / 2
      }
    }

    function sO(OO, yO) {
      const EO = OO.getBoundingClientRect(),
        kO = yO.getBoundingClientRect();
      return Math.max(EO.left, kO.left) < Math.min(EO.right, kO.right) && Math.max(EO.top, kO.top) < Math.min(EO.bottom, kO.bottom)
    }

    function oO(OO, yO, EO, kO) {
      const LO = OO.getBoundingClientRect();
      return yO >= LO.left - kO && yO <= LO.right + kO && EO >= LO.top - kO && EO <= LO.bottom + kO
    }

    function iO(OO) {
      (0, LO.j)("leavecover", OO)
    }
    const lO = new Set;

    function TO() {
      lO.clear()
    }

    function uO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iO;
      const kO = OO.ownerDocument,
        LO = kO.defaultView;
      if (null === LO) return () => {};
      const zO = (OO, yO, LO, zO) => {
          if (null === OO) return;
          const nO = kO.getElementById("root"),
            dO = `${zO}.${pO(OO,nO)}`,
            BO = mO(OO, yO, nO, LO, zO);
          null === BO || lO.has(dO) || (lO.add(dO), EO(BO))
        },
        nO = EO => {
          const LO = OO.isConnected ? jO(OO) : null;
          null !== LO && zO(kO.elementFromPoint(LO.x, LO.y), OO, EO, yO)
        };
      let dO = null;
      const BO = OO => {
          dO = {
            x: OO.clientX,
            y: OO.clientY
          }
        },
        HO = "inventory" === yO || "chest" === yO,
        QO = (OO, yO, EO) => {
          const kO = jO(yO),
            LO = null !== kO && oO(OO, kO.x, kO.y, 0),
            nO = dO,
            BO = null !== nO && oO(yO, nO.x, nO.y, FO);
          sO(OO, yO) && (LO || BO) && zO(OO, yO, "blurIframe", EO)
        };
      let hO = null;
      const VO = () => {
          hO = setTimeout((() => {
            hO = null;
            const EO = kO.activeElement;
            if ("IFRAME" !== (null === EO || void 0 === EO ? void 0 : EO.tagName) || !OO.isConnected) return;
            QO(EO, OO, yO);
            const LO = HO ? kO.querySelector(GO) : null;
            null !== LO && QO(EO, LO, "hotbar")
          }), 0)
        },
        tO = LO.requestAnimationFrame((() => {
          nO("open")
        })),
        gO = setTimeout((() => {
          nO("recheck")
        }), cO),
        wO = HO ? OO => {
          BO(OO);
          const yO = kO.querySelector(GO);
          null !== yO && oO(yO, OO.clientX, OO.clientY, 0) && zO(kO.elementFromPoint(OO.clientX, OO.clientY), yO, "pointerup" === OO.type ? "pointerup" : "pointerdown", "hotbar")
        } : BO;
      return LO.addEventListener("pointermove", BO, {
        capture: !0,
        passive: !0
      }), LO.addEventListener("pointerdown", wO, {
        capture: !0,
        passive: !0
      }), LO.addEventListener("pointerup", wO, {
        capture: !0,
        passive: !0
      }), LO.addEventListener("blur", VO), () => {
        LO.cancelAnimationFrame(tO), clearTimeout(gO), null !== hO && clearTimeout(hO), LO.removeEventListener("pointermove", BO, {
          capture: !0
        }), LO.removeEventListener("pointerdown", wO, {
          capture: !0
        }), LO.removeEventListener("pointerup", wO, {
          capture: !0
        }), LO.removeEventListener("blur", VO)
      }
    }

    function qO() {
      (0, kO.c)(((OO, yO) => uO(OO, yO)))
    }
  },
  7114: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      c: () => LO
    });
    let kO = null;

    function LO(OO) {
      kO = OO
    }

    function zO() {
      return kO
    }
  },
  7116: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => RO,
      g: () => hO,
      j: () => LO,
      n: () => VO,
      p: () => bO
    });
    var kO = EO(7119);
    const LO = "preroll",
      zO = "PrerollWaiting",
      nO = 1e4,
      dO = /click the play icon/i,
      BO = 200;
    let HO = 0,
      QO = null;

    function hO() {
      return {
        waiting: HO > 0,
        newest: QO
      }
    }

    function VO() {
      const OO = document.getElementById(LO);
      return null === OO ? null : tO(OO).filter(gO).map((OO => ({
        width: OO.clientWidth,
        height: OO.clientHeight,
        state: OO.ended ? "ended" : wO(OO) ? "playing" : "paused",
        playedS: OO.currentTime
      })))
    }

    function tO(OO) {
      const yO = [...OO.querySelectorAll("video")];
      for (const EO of OO.querySelectorAll("iframe")) {
        let OO = null;
        try {
          OO = EO.contentDocument
        } catch {}
        null !== OO && yO.push(...tO(OO))
      }
      return yO
    }

    function gO(OO) {
      return OO.clientWidth > 1 && OO.clientHeight > 1
    }

    function wO(OO) {
      return !OO.paused && OO.currentTime > 0
    }
    const bO = 6e4,
      DO = 1e3,
      UO = 5e3;

    function RO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bO;
      const hO = document.getElementById(LO);
      if (null === hO) return OO(!0), () => {};
      const VO = {
        opened: null,
        shown: null
      };
      QO = VO;
      let RO = !1;
      const KO = OO => {
        RO || (RO = !0, VO.opened = {
          why: OO,
          at: performance.now()
        }, clearTimeout(NO), HO--, 0 === HO && hO.classList.remove(zO))
      };
      let cO = !1;
      const FO = yO => {
          if (cO) return;
          cO = !0, clearInterval(oO), clearTimeout(IO), sO.disconnect(), ZO.clear();
          for (const OO of TO) OO.removeEventListener("resize", lO);
          window.removeEventListener("orientationchange", lO), pO.abort();
          const EO = RO;
          KO(yO), "ended" !== yO && (EO && (VO.shown = {
            why: yO,
            at: performance.now()
          }), OO(!0))
        },
        fO = new WeakSet,
        GO = new WeakSet,
        ZO = new Set,
        vO = OO => {
          sO.observe(OO, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        JO = new WeakSet,
        pO = new AbortController,
        mO = OO => {
          if (cO) return;
          JO.has(OO) || (JO.add(OO), OO.addEventListener("load", (() => {
            mO(OO)
          }), {
            signal: pO.signal
          }));
          let yO = null;
          try {
            yO = OO.contentDocument
          } catch {}
          if (null !== yO && !ZO.has(yO)) {
            ZO.add(yO), vO(yO);
            for (const OO of yO.querySelectorAll("iframe")) mO(OO)
          }
        },
        jO = OO => {
          let yO = !1;
          for (const LO of OO) {
            var EO;
            "characterData" === LO.type && dO.test(null !== (EO = LO.target.textContent) && void 0 !== EO ? EO : "") && (yO = !0), "attributes" === LO.type && (null === LO.oldValue || LO.target.hasAttribute("autoplay") || fO.add(LO.target));
            for (const OO of LO.addedNodes) {
              var kO;
              if (dO.test(null !== (kO = OO.textContent) && void 0 !== kO ? kO : "") && (yO = !0), "IFRAME" === OO.nodeName) mO(OO);
              else if (OO.nodeType === Node.ELEMENT_NODE)
                for (const yO of OO.querySelectorAll("iframe")) mO(yO)
            }
          }
          yO && FO("clickToPlay")
        },
        sO = new MutationObserver(jO);
      vO(hO);
      for (const kO of hO.querySelectorAll("iframe")) mO(kO);
      HO++, hO.classList.add(zO);
      const oO = setInterval((() => {
        if (jO(sO.takeRecords()), !cO) {
          for (const OO of hO.querySelectorAll("iframe")) mO(OO);
          if ((0, kO.c)(hO)) FO("frame");
          else
            for (const OO of tO(hO))
              if (OO.autoplay ? GO.add(OO) : GO.has(OO) && fO.add(OO), gO(OO) && (wO(OO) || fO.has(OO) && !OO.autoplay)) return void FO("video")
        }
      }), BO);
      let iO = -1 / 0;
      const lO = () => {
          iO = Date.now()
        },
        TO = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const kO of TO) kO.addEventListener("resize", lO);
      window.addEventListener("orientationchange", lO);
      const uO = Date.now(),
        qO = uO + yO + UO,
        xO = () => {
          const yO = iO + DO - Date.now();
          yO > 0 && Date.now() < qO ? NO = setTimeout(xO, Math.min(yO, qO - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-uO)/1e3}s, letting it take clicks`), KO("bound"), OO(!1))
        };
      let NO = setTimeout(xO, yO);
      const IO = setTimeout((() => {
        FO("ended")
      }), Math.max(yO, EO));
      return () => {
        FO("ended")
      }
    }
  },
  7119: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      e: () => zO,
      i: () => kO
    });
    const kO = .05,
      LO = .25;

    function zO(OO, yO) {
      const EO = Number.parseFloat(yO.getComputedStyle(OO).opacity);
      return Number.isNaN(EO) ? 1 : EO
    }

    function nO(OO, yO, EO) {
      let kO = 1,
        LO = OO;
      for (; null !== LO;) kO *= zO(LO, EO), LO = LO === yO ? null : LO.parentElement;
      return kO
    }

    function dO(OO) {
      const yO = OO.ownerDocument.defaultView;
      if (null === yO) return !1;
      const EO = yO.innerWidth * yO.innerHeight * LO;
      for (const LO of OO.querySelectorAll("iframe")) {
        var zO;
        if (!(LO.clientWidth * LO.clientHeight < EO || !1 === (null === (zO = LO.checkVisibility) || void 0 === zO ? void 0 : zO.call(LO, {
            visibilityProperty: !0
          }))) && nO(LO, OO, yO) >= kO) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);