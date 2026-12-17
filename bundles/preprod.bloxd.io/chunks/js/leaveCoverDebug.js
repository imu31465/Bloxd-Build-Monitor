export const id = 56;
export const ids = [56];
export const modules = {
  7569: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      HOTBAR_SELECTOR: () => sO,
      POINTER_MARGIN_PX: () => KO,
      RECHECK_MS: () => ZO,
      iframeHost: () => RO,
      isNear: () => WO,
      leaveCoverLine: () => yO,
      overlaps: () => YO,
      resetLeaveCoverDebugForTest: () => lO,
      startLeaveCoverDebug: () => qO,
      startLeaveCoverProbe: () => dO,
      whereIs: () => eO
    });
    var TO = MO(7575),
      SO = MO(1687),
      HO = MO(7578),
      IO = MO(2310);
    const uO = 80;

    function kO(OO) {
      const DO = OO.trim().replace(/[\s=]+/g, ".").slice(0, uO);
      return "" === DO ? "-" : DO
    }

    function aO(OO) {
      const DO = Number.parseFloat(OO.opacity);
      return Number.isNaN(DO) ? 1 : DO
    }

    function QO(OO, DO) {
      return String(Number(OO.toFixed(DO)))
    }
    const LO = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function gO(OO, DO) {
      const MO = DO.getComputedStyle(OO);
      let TO = aO(MO);
      for (let SO = OO.parentElement; null !== SO; SO = SO.parentElement) TO *= aO(DO.getComputedStyle(SO));
      return {
        opacity: `${kO(MO.opacity)}/${QO(TO,2)}`,
        visibility: kO(MO.visibility),
        display: kO(MO.display)
      }
    }

    function zO(OO) {
      const DO = OO.getBoundingClientRect();
      return `${Math.round(DO.width)}x${Math.round(DO.height)}`
    }

    function EO() {
      if ((0, IO.f)()) return "showing";
      const OO = (0, IO.c)();
      return null === OO ? "-" : xO(OO.endedAt)
    }

    function PO() {
      const OO = (0, IO.o)();
      return null === OO ? "-" : QO(OO / 1e3, 1)
    }

    function xO(OO) {
      return QO(Math.max(0, performance.now() - OO) / 1e3, 1)
    }

    function XO() {
      const {
        waiting: OO,
        newest: DO
      } = (0, HO.h)();
      if (OO) return "waiting";
      if (null === DO || null === DO.opened) return "-";
      const MO = `${DO.opened.why}.${xO(DO.opened.at)}`;
      return null === DO.shown ? MO : `${MO}>${DO.shown.why}.${xO(DO.shown.at)}`
    }
    const pO = 3;

    function wO() {
      const OO = (0, HO.n)();
      if (null === OO) return "-";
      if (0 === OO.length) return "none";
      const DO = OO.slice(0, pO).map((OO => `${OO.width}x${OO.height}.${OO.state}.${QO(OO.playedS,1)}`)),
        MO = OO.length - DO.length;
      return DO.join("+") + (MO > 0 ? `+${MO}more` : "")
    }

    function CO(OO) {
      const DO = OO.getElementById(HO.l),
        MO = OO.defaultView;
      if (null === DO || null === MO) return "-";
      const TO = gO(DO, MO),
        SO = kO(MO.getComputedStyle(DO).pointerEvents || "auto"),
        IO = DO.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${zO(DO)}.${TO.display}.${TO.visibility}.${TO.opacity}.${SO}${IO}`
    }
    const ZO = 2e3,
      KO = 32,
      UO = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      sO = ".HotBarContainer",
      AO = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function RO(OO, DO) {
      const MO = OO.getAttribute("src");
      if (null === MO || "" === MO.trim()) return "none";
      try {
        const OO = new URL(MO, DO);
        return "http:" === OO.protocol || "https:" === OO.protocol ? OO.hostname : OO.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function jO(OO) {
      const DO = OO.closest(`#${HO.l}`);
      return null === DO ? "no" : DO === OO ? "self" : "inside"
    }

    function eO(OO, DO) {
      return null !== OO.closest(UO) ? "banner" : null !== DO && DO.contains(OO) ? "app" : "body"
    }

    function yO(OO, DO, MO, TO, SO) {
      var HO, IO, uO;
      if (null === OO || function(OO, DO, MO) {
          return OO === DO || DO.contains(OO) || "hotbar" === MO && null !== OO.closest(AO)
        }(OO, DO, SO)) return null;
      const aO = OO.ownerDocument.defaultView,
        QO = null === aO || void 0 === aO ? void 0 : aO.getComputedStyle(OO),
        xO = null === aO ? LO : gO(OO, aO),
        pO = "IFRAME" === OO.tagName ? OO : OO.contains(DO) ? null : OO.querySelector("iframe"),
        ZO = null === pO || null === aO ? LO : gO(pO, aO);
      var KO;
      return `${SO} covered ${[["trigger",TO],["where",eO(OO,MO)],["tag",OO.tagName.toLowerCase()],["id",kO(OO.id)],["class",kO(null!==(HO=OO.getAttribute("class"))&&void 0!==HO?HO:"")],["z",kO(null!==(IO=null===QO||void 0===QO?void 0:QO.zIndex)&&void 0!==IO?IO:"")],["position",kO(null!==(uO=null===QO||void 0===QO?void 0:QO.position)&&void 0!==uO?uO:"")],["size",zO(OO)],["iframe",null===pO?"-":kO(RO(pO,OO.ownerDocument.baseURI))],["preroll",jO(OO)],["opacity",xO.opacity],["visibility",xO.visibility],["display",xO.display],["frameSize",null===pO?"-":zO(pO)],["frameOpacity",ZO.opacity],["frameVisibility",ZO.visibility],["frameDisplay",ZO.display],...(KO=OO.ownerDocument,[["adEndedAgo",EO()],["adRequestedAgo",PO()],["gate",XO()],["adVideo",wO()],["prerollLayer",CO(KO)]])].map((OO=>{let[DO,MO]=OO;return`${DO}=${MO}`})).join(" ")}`
    }

    function iO(OO) {
      const DO = OO.getBoundingClientRect();
      return 0 === DO.width || 0 === DO.height ? null : {
        x: DO.left + DO.width / 2,
        y: DO.top + DO.height / 2
      }
    }

    function YO(OO, DO) {
      const MO = OO.getBoundingClientRect(),
        TO = DO.getBoundingClientRect();
      return Math.max(MO.left, TO.left) < Math.min(MO.right, TO.right) && Math.max(MO.top, TO.top) < Math.min(MO.bottom, TO.bottom)
    }

    function WO(OO, DO, MO, TO) {
      const SO = OO.getBoundingClientRect();
      return DO >= SO.left - TO && DO <= SO.right + TO && MO >= SO.top - TO && MO <= SO.bottom + TO
    }

    function fO(OO) {
      (0, SO.f)("leavecover", OO)
    }
    const NO = new Set;

    function lO() {
      NO.clear()
    }

    function dO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fO;
      const TO = OO.ownerDocument,
        SO = TO.defaultView;
      if (null === SO) return () => {};
      const HO = (OO, DO, SO, HO) => {
          if (null === OO) return;
          const IO = TO.getElementById("root"),
            uO = `${HO}.${eO(OO,IO)}`,
            kO = yO(OO, DO, IO, SO, HO);
          null === kO || NO.has(uO) || (NO.add(uO), MO(kO))
        },
        IO = MO => {
          const SO = OO.isConnected ? iO(OO) : null;
          null !== SO && HO(TO.elementFromPoint(SO.x, SO.y), OO, MO, DO)
        };
      let uO = null;
      const kO = OO => {
          uO = {
            x: OO.clientX,
            y: OO.clientY
          }
        },
        aO = "inventory" === DO || "chest" === DO,
        QO = (OO, DO, MO) => {
          const TO = iO(DO),
            SO = null !== TO && WO(OO, TO.x, TO.y, 0),
            IO = uO,
            kO = null !== IO && WO(DO, IO.x, IO.y, KO);
          YO(OO, DO) && (SO || kO) && HO(OO, DO, "blurIframe", MO)
        };
      let LO = null;
      const gO = () => {
          LO = setTimeout((() => {
            LO = null;
            const MO = TO.activeElement;
            if ("IFRAME" !== (null === MO || void 0 === MO ? void 0 : MO.tagName) || !OO.isConnected) return;
            QO(MO, OO, DO);
            const SO = aO ? TO.querySelector(sO) : null;
            null !== SO && QO(MO, SO, "hotbar")
          }), 0)
        },
        zO = SO.requestAnimationFrame((() => {
          IO("open")
        })),
        EO = setTimeout((() => {
          IO("recheck")
        }), ZO),
        PO = aO ? OO => {
          kO(OO);
          const DO = TO.querySelector(sO);
          null !== DO && WO(DO, OO.clientX, OO.clientY, 0) && HO(TO.elementFromPoint(OO.clientX, OO.clientY), DO, "pointerup" === OO.type ? "pointerup" : "pointerdown", "hotbar")
        } : kO;
      return SO.addEventListener("pointermove", kO, {
        capture: !0,
        passive: !0
      }), SO.addEventListener("pointerdown", PO, {
        capture: !0,
        passive: !0
      }), SO.addEventListener("pointerup", PO, {
        capture: !0,
        passive: !0
      }), SO.addEventListener("blur", gO), () => {
        SO.cancelAnimationFrame(zO), clearTimeout(EO), null !== LO && clearTimeout(LO), SO.removeEventListener("pointermove", kO, {
          capture: !0
        }), SO.removeEventListener("pointerdown", PO, {
          capture: !0
        }), SO.removeEventListener("pointerup", PO, {
          capture: !0
        }), SO.removeEventListener("blur", gO)
      }
    }

    function qO() {
      (0, TO.g)(((OO, DO) => dO(OO, DO)))
    }
  },
  7575: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      g: () => SO
    });
    let TO = null;

    function SO(OO) {
      TO = OO
    }

    function HO() {
      return TO
    }
  },
  7578: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => wO,
      h: () => LO,
      l: () => SO,
      n: () => gO,
      q: () => xO
    });
    var TO = MO(7580);
    const SO = "preroll",
      HO = "PrerollWaiting",
      IO = 1e4,
      uO = /click the play icon/i,
      kO = 200;
    let aO = 0,
      QO = null;

    function LO() {
      return {
        waiting: aO > 0,
        newest: QO
      }
    }

    function gO() {
      const OO = document.getElementById(SO);
      return null === OO ? null : zO(OO).filter(EO).map((OO => ({
        width: OO.clientWidth,
        height: OO.clientHeight,
        state: OO.ended ? "ended" : PO(OO) ? "playing" : "paused",
        playedS: OO.currentTime
      })))
    }

    function zO(OO) {
      const DO = [...OO.querySelectorAll("video")];
      for (const MO of OO.querySelectorAll("iframe")) {
        let OO = null;
        try {
          OO = MO.contentDocument
        } catch {}
        null !== OO && DO.push(...zO(OO))
      }
      return DO
    }

    function EO(OO) {
      return OO.clientWidth > 1 && OO.clientHeight > 1
    }

    function PO(OO) {
      return !OO.paused && OO.currentTime > 0
    }
    const xO = 6e4,
      XO = 1e3,
      pO = 5e3;

    function wO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IO,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xO;
      const LO = document.getElementById(SO);
      if (null === LO) return OO(!0), () => {};
      const gO = {
        opened: null,
        shown: null
      };
      QO = gO;
      let wO = !1;
      const CO = OO => {
        wO || (wO = !0, gO.opened = {
          why: OO,
          at: performance.now()
        }, clearTimeout(rO), aO--, 0 === aO && LO.classList.remove(HO))
      };
      let ZO = !1;
      const KO = DO => {
          if (ZO) return;
          ZO = !0, clearInterval(WO), clearTimeout(cO), YO.disconnect(), AO.clear();
          for (const OO of lO) OO.removeEventListener("resize", NO);
          window.removeEventListener("orientationchange", NO), eO.abort();
          const MO = wO;
          CO(DO), "ended" !== DO && (MO && (gO.shown = {
            why: DO,
            at: performance.now()
          }), OO(!0))
        },
        UO = new WeakSet,
        sO = new WeakSet,
        AO = new Set,
        RO = OO => {
          YO.observe(OO, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        jO = new WeakSet,
        eO = new AbortController,
        yO = OO => {
          if (ZO) return;
          jO.has(OO) || (jO.add(OO), OO.addEventListener("load", (() => {
            yO(OO)
          }), {
            signal: eO.signal
          }));
          let DO = null;
          try {
            DO = OO.contentDocument
          } catch {}
          if (null !== DO && !AO.has(DO)) {
            AO.add(DO), RO(DO);
            for (const OO of DO.querySelectorAll("iframe")) yO(OO)
          }
        },
        iO = OO => {
          let DO = !1;
          for (const SO of OO) {
            var MO;
            "characterData" === SO.type && uO.test(null !== (MO = SO.target.textContent) && void 0 !== MO ? MO : "") && (DO = !0), "attributes" === SO.type && (null === SO.oldValue || SO.target.hasAttribute("autoplay") || UO.add(SO.target));
            for (const OO of SO.addedNodes) {
              var TO;
              if (uO.test(null !== (TO = OO.textContent) && void 0 !== TO ? TO : "") && (DO = !0), "IFRAME" === OO.nodeName) yO(OO);
              else if (OO.nodeType === Node.ELEMENT_NODE)
                for (const DO of OO.querySelectorAll("iframe")) yO(DO)
            }
          }
          DO && KO("clickToPlay")
        },
        YO = new MutationObserver(iO);
      RO(LO);
      for (const TO of LO.querySelectorAll("iframe")) yO(TO);
      aO++, LO.classList.add(HO);
      const WO = setInterval((() => {
        if (iO(YO.takeRecords()), !ZO) {
          for (const OO of LO.querySelectorAll("iframe")) yO(OO);
          if ((0, TO.e)(LO)) KO("frame");
          else
            for (const OO of zO(LO))
              if (OO.autoplay ? sO.add(OO) : sO.has(OO) && UO.add(OO), EO(OO) && (PO(OO) || UO.has(OO) && !OO.autoplay)) return void KO("video")
        }
      }), kO);
      let fO = -1 / 0;
      const NO = () => {
          fO = Date.now()
        },
        lO = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const TO of lO) TO.addEventListener("resize", NO);
      window.addEventListener("orientationchange", NO);
      const dO = Date.now(),
        qO = dO + DO + pO,
        hO = () => {
          const DO = fO + XO - Date.now();
          DO > 0 && Date.now() < qO ? rO = setTimeout(hO, Math.min(DO, qO - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-dO)/1e3}s, letting it take clicks`), CO("bound"), OO(!1))
        };
      let rO = setTimeout(hO, DO);
      const cO = setTimeout((() => {
        KO("ended")
      }), Math.max(DO, MO));
      return () => {
        KO("ended")
      }
    }
  },
  7580: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      i: () => HO,
      j: () => TO
    });
    const TO = .05,
      SO = .25;

    function HO(OO, DO) {
      const MO = Number.parseFloat(DO.getComputedStyle(OO).opacity);
      return Number.isNaN(MO) ? 1 : MO
    }

    function IO(OO, DO, MO) {
      let TO = 1,
        SO = OO;
      for (; null !== SO;) TO *= HO(SO, MO), SO = SO === DO ? null : SO.parentElement;
      return TO
    }

    function uO(OO) {
      const DO = OO.ownerDocument.defaultView;
      if (null === DO) return !1;
      const MO = DO.innerWidth * DO.innerHeight * SO;
      for (const SO of OO.querySelectorAll("iframe")) {
        var HO;
        if (!(SO.clientWidth * SO.clientHeight < MO || !1 === (null === (HO = SO.checkVisibility) || void 0 === HO ? void 0 : HO.call(SO, {
            visibilityProperty: !0
          }))) && IO(SO, OO, DO) >= TO) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);