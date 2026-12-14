export const id = 51;
export const ids = [51];
export const modules = {
  7306: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      HOTBAR_SELECTOR: () => PY,
      POINTER_MARGIN_PX: () => LY,
      RECHECK_MS: () => AY,
      iframeHost: () => jY,
      isNear: () => zY,
      leaveCoverLine: () => wY,
      overlaps: () => gY,
      resetLeaveCoverDebugForTest: () => OY,
      startLeaveCoverDebug: () => tY,
      startLeaveCoverProbe: () => WY,
      whereIs: () => hY
    });
    var lY = bY(7315),
      HY = bY(1688),
      vY = bY(7322),
      qY = bY(2280);
    const BY = 80;

    function VY(YY) {
      const QY = YY.trim().replace(/[\s=]+/g, ".").slice(0, BY);
      return "" === QY ? "-" : QY
    }

    function yY(YY) {
      const QY = Number.parseFloat(YY.opacity);
      return Number.isNaN(QY) ? 1 : QY
    }

    function pY(YY, QY) {
      return String(Number(YY.toFixed(QY)))
    }
    const ZY = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function fY(YY, QY) {
      const bY = QY.getComputedStyle(YY);
      let lY = yY(bY);
      for (let HY = YY.parentElement; null !== HY; HY = HY.parentElement) lY *= yY(QY.getComputedStyle(HY));
      return {
        opacity: `${VY(bY.opacity)}/${pY(lY,2)}`,
        visibility: VY(bY.visibility),
        display: VY(bY.display)
      }
    }

    function CY(YY) {
      const QY = YY.getBoundingClientRect();
      return `${Math.round(QY.width)}x${Math.round(QY.height)}`
    }

    function oY() {
      if ((0, qY.f)()) return "showing";
      const YY = (0, qY.c)();
      return null === YY ? "-" : xY(YY.endedAt)
    }

    function FY() {
      const YY = (0, qY.r)();
      return null === YY ? "-" : pY(YY / 1e3, 1)
    }

    function xY(YY) {
      return pY(Math.max(0, performance.now() - YY) / 1e3, 1)
    }

    function KY() {
      const {
        waiting: YY,
        newest: QY
      } = (0, vY.g)();
      if (YY) return "waiting";
      if (null === QY || null === QY.opened) return "-";
      const bY = `${QY.opened.why}.${xY(QY.opened.at)}`;
      return null === QY.shown ? bY : `${bY}>${QY.shown.why}.${xY(QY.shown.at)}`
    }
    const eY = 3;

    function DY() {
      const YY = (0, vY.n)();
      if (null === YY) return "-";
      if (0 === YY.length) return "none";
      const QY = YY.slice(0, eY).map((YY => `${YY.width}x${YY.height}.${YY.state}.${pY(YY.playedS,1)}`)),
        bY = YY.length - QY.length;
      return QY.join("+") + (bY > 0 ? `+${bY}more` : "")
    }

    function GY(YY) {
      const QY = YY.getElementById(vY.j),
        bY = YY.defaultView;
      if (null === QY || null === bY) return "-";
      const lY = fY(QY, bY),
        HY = VY(bY.getComputedStyle(QY).pointerEvents || "auto"),
        qY = QY.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${CY(QY)}.${lY.display}.${lY.visibility}.${lY.opacity}.${HY}${qY}`
    }
    const AY = 2e3,
      LY = 32,
      mY = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      PY = ".HotBarContainer",
      rY = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function jY(YY, QY) {
      const bY = YY.getAttribute("src");
      if (null === bY || "" === bY.trim()) return "none";
      try {
        const YY = new URL(bY, QY);
        return "http:" === YY.protocol || "https:" === YY.protocol ? YY.hostname : YY.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function cY(YY) {
      const QY = YY.closest(`#${vY.j}`);
      return null === QY ? "no" : QY === YY ? "self" : "inside"
    }

    function hY(YY, QY) {
      return null !== YY.closest(mY) ? "banner" : null !== QY && QY.contains(YY) ? "app" : "body"
    }

    function wY(YY, QY, bY, lY, HY) {
      var vY, qY, BY;
      if (null === YY || function(YY, QY, bY) {
          return YY === QY || QY.contains(YY) || "hotbar" === bY && null !== YY.closest(rY)
        }(YY, QY, HY)) return null;
      const yY = YY.ownerDocument.defaultView,
        pY = null === yY || void 0 === yY ? void 0 : yY.getComputedStyle(YY),
        xY = null === yY ? ZY : fY(YY, yY),
        eY = "IFRAME" === YY.tagName ? YY : YY.contains(QY) ? null : YY.querySelector("iframe"),
        AY = null === eY || null === yY ? ZY : fY(eY, yY);
      var LY;
      return `${HY} covered ${[["trigger",lY],["where",hY(YY,bY)],["tag",YY.tagName.toLowerCase()],["id",VY(YY.id)],["class",VY(null!==(vY=YY.getAttribute("class"))&&void 0!==vY?vY:"")],["z",VY(null!==(qY=null===pY||void 0===pY?void 0:pY.zIndex)&&void 0!==qY?qY:"")],["position",VY(null!==(BY=null===pY||void 0===pY?void 0:pY.position)&&void 0!==BY?BY:"")],["size",CY(YY)],["iframe",null===eY?"-":VY(jY(eY,YY.ownerDocument.baseURI))],["preroll",cY(YY)],["opacity",xY.opacity],["visibility",xY.visibility],["display",xY.display],["frameSize",null===eY?"-":CY(eY)],["frameOpacity",AY.opacity],["frameVisibility",AY.visibility],["frameDisplay",AY.display],...(LY=YY.ownerDocument,[["adEndedAgo",oY()],["adRequestedAgo",FY()],["gate",KY()],["adVideo",DY()],["prerollLayer",GY(LY)]])].map((YY=>{let[QY,bY]=YY;return`${QY}=${bY}`})).join(" ")}`
    }

    function dY(YY) {
      const QY = YY.getBoundingClientRect();
      return 0 === QY.width || 0 === QY.height ? null : {
        x: QY.left + QY.width / 2,
        y: QY.top + QY.height / 2
      }
    }

    function gY(YY, QY) {
      const bY = YY.getBoundingClientRect(),
        lY = QY.getBoundingClientRect();
      return Math.max(bY.left, lY.left) < Math.min(bY.right, lY.right) && Math.max(bY.top, lY.top) < Math.min(bY.bottom, lY.bottom)
    }

    function zY(YY, QY, bY, lY) {
      const HY = YY.getBoundingClientRect();
      return QY >= HY.left - lY && QY <= HY.right + lY && bY >= HY.top - lY && bY <= HY.bottom + lY
    }

    function iY(YY) {
      (0, HY.j)("leavecover", YY)
    }
    const uY = new Set;

    function OY() {
      uY.clear()
    }

    function WY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iY;
      const lY = YY.ownerDocument,
        HY = lY.defaultView;
      if (null === HY) return () => {};
      const vY = (YY, QY, HY, vY) => {
          if (null === YY) return;
          const qY = lY.getElementById("root"),
            BY = `${vY}.${hY(YY,qY)}`,
            VY = wY(YY, QY, qY, HY, vY);
          null === VY || uY.has(BY) || (uY.add(BY), bY(VY))
        },
        qY = bY => {
          const HY = YY.isConnected ? dY(YY) : null;
          null !== HY && vY(lY.elementFromPoint(HY.x, HY.y), YY, bY, QY)
        };
      let BY = null;
      const VY = YY => {
          BY = {
            x: YY.clientX,
            y: YY.clientY
          }
        },
        yY = "inventory" === QY || "chest" === QY,
        pY = (YY, QY, bY) => {
          const lY = dY(QY),
            HY = null !== lY && zY(YY, lY.x, lY.y, 0),
            qY = BY,
            VY = null !== qY && zY(QY, qY.x, qY.y, LY);
          gY(YY, QY) && (HY || VY) && vY(YY, QY, "blurIframe", bY)
        };
      let ZY = null;
      const fY = () => {
          ZY = setTimeout((() => {
            ZY = null;
            const bY = lY.activeElement;
            if ("IFRAME" !== (null === bY || void 0 === bY ? void 0 : bY.tagName) || !YY.isConnected) return;
            pY(bY, YY, QY);
            const HY = yY ? lY.querySelector(PY) : null;
            null !== HY && pY(bY, HY, "hotbar")
          }), 0)
        },
        CY = HY.requestAnimationFrame((() => {
          qY("open")
        })),
        oY = setTimeout((() => {
          qY("recheck")
        }), AY),
        FY = yY ? YY => {
          VY(YY);
          const QY = lY.querySelector(PY);
          null !== QY && zY(QY, YY.clientX, YY.clientY, 0) && vY(lY.elementFromPoint(YY.clientX, YY.clientY), QY, "pointerup" === YY.type ? "pointerup" : "pointerdown", "hotbar")
        } : VY;
      return HY.addEventListener("pointermove", VY, {
        capture: !0,
        passive: !0
      }), HY.addEventListener("pointerdown", FY, {
        capture: !0,
        passive: !0
      }), HY.addEventListener("pointerup", FY, {
        capture: !0,
        passive: !0
      }), HY.addEventListener("blur", fY), () => {
        HY.cancelAnimationFrame(CY), clearTimeout(oY), null !== ZY && clearTimeout(ZY), HY.removeEventListener("pointermove", VY, {
          capture: !0
        }), HY.removeEventListener("pointerdown", FY, {
          capture: !0
        }), HY.removeEventListener("pointerup", FY, {
          capture: !0
        }), HY.removeEventListener("blur", fY)
      }
    }

    function tY() {
      (0, lY.e)(((YY, QY) => WY(YY, QY)))
    }
  },
  7315: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      e: () => HY
    });
    let lY = null;

    function HY(YY) {
      lY = YY
    }

    function vY() {
      return lY
    }
  },
  7322: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => DY,
      g: () => ZY,
      j: () => HY,
      n: () => fY,
      o: () => xY
    });
    var lY = bY(7330);
    const HY = "preroll",
      vY = "PrerollWaiting",
      qY = 1e4,
      BY = /click the play icon/i,
      VY = 200;
    let yY = 0,
      pY = null;

    function ZY() {
      return {
        waiting: yY > 0,
        newest: pY
      }
    }

    function fY() {
      const YY = document.getElementById(HY);
      return null === YY ? null : CY(YY).filter(oY).map((YY => ({
        width: YY.clientWidth,
        height: YY.clientHeight,
        state: YY.ended ? "ended" : FY(YY) ? "playing" : "paused",
        playedS: YY.currentTime
      })))
    }

    function CY(YY) {
      const QY = [...YY.querySelectorAll("video")];
      for (const bY of YY.querySelectorAll("iframe")) {
        let YY = null;
        try {
          YY = bY.contentDocument
        } catch {}
        null !== YY && QY.push(...CY(YY))
      }
      return QY
    }

    function oY(YY) {
      return YY.clientWidth > 1 && YY.clientHeight > 1
    }

    function FY(YY) {
      return !YY.paused && YY.currentTime > 0
    }
    const xY = 6e4,
      KY = 1e3,
      eY = 5e3;

    function DY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qY,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xY;
      const ZY = document.getElementById(HY);
      if (null === ZY) return YY(!0), () => {};
      const fY = {
        opened: null,
        shown: null
      };
      pY = fY;
      let DY = !1;
      const GY = YY => {
        DY || (DY = !0, fY.opened = {
          why: YY,
          at: performance.now()
        }, clearTimeout(UY), yY--, 0 === yY && ZY.classList.remove(vY))
      };
      let AY = !1;
      const LY = QY => {
          if (AY) return;
          AY = !0, clearInterval(zY), clearTimeout(NY), gY.disconnect(), rY.clear();
          for (const YY of OY) YY.removeEventListener("resize", uY);
          window.removeEventListener("orientationchange", uY), hY.abort();
          const bY = DY;
          GY(QY), "ended" !== QY && (bY && (fY.shown = {
            why: QY,
            at: performance.now()
          }), YY(!0))
        },
        mY = new WeakSet,
        PY = new WeakSet,
        rY = new Set,
        jY = YY => {
          gY.observe(YY, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        cY = new WeakSet,
        hY = new AbortController,
        wY = YY => {
          if (AY) return;
          cY.has(YY) || (cY.add(YY), YY.addEventListener("load", (() => {
            wY(YY)
          }), {
            signal: hY.signal
          }));
          let QY = null;
          try {
            QY = YY.contentDocument
          } catch {}
          if (null !== QY && !rY.has(QY)) {
            rY.add(QY), jY(QY);
            for (const YY of QY.querySelectorAll("iframe")) wY(YY)
          }
        },
        dY = YY => {
          let QY = !1;
          for (const HY of YY) {
            var bY;
            "characterData" === HY.type && BY.test(null !== (bY = HY.target.textContent) && void 0 !== bY ? bY : "") && (QY = !0), "attributes" === HY.type && (null === HY.oldValue || HY.target.hasAttribute("autoplay") || mY.add(HY.target));
            for (const YY of HY.addedNodes) {
              var lY;
              if (BY.test(null !== (lY = YY.textContent) && void 0 !== lY ? lY : "") && (QY = !0), "IFRAME" === YY.nodeName) wY(YY);
              else if (YY.nodeType === Node.ELEMENT_NODE)
                for (const QY of YY.querySelectorAll("iframe")) wY(QY)
            }
          }
          QY && LY("clickToPlay")
        },
        gY = new MutationObserver(dY);
      jY(ZY);
      for (const lY of ZY.querySelectorAll("iframe")) wY(lY);
      yY++, ZY.classList.add(vY);
      const zY = setInterval((() => {
        if (dY(gY.takeRecords()), !AY) {
          for (const YY of ZY.querySelectorAll("iframe")) wY(YY);
          if ((0, lY.b)(ZY)) LY("frame");
          else
            for (const YY of CY(ZY))
              if (YY.autoplay ? PY.add(YY) : PY.has(YY) && mY.add(YY), oY(YY) && (FY(YY) || mY.has(YY) && !YY.autoplay)) return void LY("video")
        }
      }), VY);
      let iY = -1 / 0;
      const uY = () => {
          iY = Date.now()
        },
        OY = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const lY of OY) lY.addEventListener("resize", uY);
      window.addEventListener("orientationchange", uY);
      const WY = Date.now(),
        tY = WY + QY + eY,
        EY = () => {
          const QY = iY + KY - Date.now();
          QY > 0 && Date.now() < tY ? UY = setTimeout(EY, Math.min(QY, tY - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-WY)/1e3}s, letting it take clicks`), GY("bound"), YY(!1))
        };
      let UY = setTimeout(EY, QY);
      const NY = setTimeout((() => {
        LY("ended")
      }), Math.max(QY, bY));
      return () => {
        LY("ended")
      }
    }
  },
  7330: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      d: () => vY,
      f: () => lY
    });
    const lY = .05,
      HY = .25;

    function vY(YY, QY) {
      const bY = Number.parseFloat(QY.getComputedStyle(YY).opacity);
      return Number.isNaN(bY) ? 1 : bY
    }

    function qY(YY, QY, bY) {
      let lY = 1,
        HY = YY;
      for (; null !== HY;) lY *= vY(HY, bY), HY = HY === QY ? null : HY.parentElement;
      return lY
    }

    function BY(YY) {
      const QY = YY.ownerDocument.defaultView;
      if (null === QY) return !1;
      const bY = QY.innerWidth * QY.innerHeight * HY;
      for (const HY of YY.querySelectorAll("iframe")) {
        var vY;
        if (!(HY.clientWidth * HY.clientHeight < bY || !1 === (null === (vY = HY.checkVisibility) || void 0 === vY ? void 0 : vY.call(HY, {
            visibilityProperty: !0
          }))) && qY(HY, YY, QY) >= lY) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);