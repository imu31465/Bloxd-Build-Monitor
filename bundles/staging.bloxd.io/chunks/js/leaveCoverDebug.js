export const id = 50;
export const ids = [50];
export const modules = {
  7054: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      HOTBAR_SELECTOR: () => wN,
      POINTER_MARGIN_PX: () => JN,
      RECHECK_MS: () => gN,
      iframeHost: () => bN,
      isNear: () => CN,
      leaveCoverLine: () => cN,
      overlaps: () => yN,
      resetLeaveCoverDebugForTest: () => pN,
      startLeaveCoverDebug: () => IN,
      startLeaveCoverProbe: () => vN,
      whereIs: () => sN
    });
    var tN = eN(7059),
      ON = eN(2892),
      VN = eN(7067),
      uN = eN(2134);
    const KN = 80;

    function HN(NN) {
      const nN = NN.trim().replace(/[\s=]+/g, ".").slice(0, KN);
      return "" === nN ? "-" : nN
    }

    function FN(NN) {
      const nN = Number.parseFloat(NN.opacity);
      return Number.isNaN(nN) ? 1 : nN
    }

    function fN(NN, nN) {
      return String(Number(NN.toFixed(nN)))
    }
    const rN = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function dN(NN, nN) {
      const eN = nN.getComputedStyle(NN);
      let tN = FN(eN);
      for (let ON = NN.parentElement; null !== ON; ON = ON.parentElement) tN *= FN(nN.getComputedStyle(ON));
      return {
        opacity: `${HN(eN.opacity)}/${fN(tN,2)}`,
        visibility: HN(eN.visibility),
        display: HN(eN.display)
      }
    }

    function LN(NN) {
      const nN = NN.getBoundingClientRect();
      return `${Math.round(nN.width)}x${Math.round(nN.height)}`
    }

    function BN() {
      if ((0, uN.h)()) return "showing";
      const NN = (0, uN.d)();
      return null === NN ? "-" : TN(NN.endedAt)
    }

    function jN() {
      const NN = (0, uN.p)();
      return null === NN ? "-" : fN(NN / 1e3, 1)
    }

    function TN(NN) {
      return fN(Math.max(0, performance.now() - NN) / 1e3, 1)
    }

    function hN() {
      const {
        waiting: NN,
        newest: nN
      } = (0, VN.h)();
      if (NN) return "waiting";
      if (null === nN || null === nN.opened) return "-";
      const eN = `${nN.opened.why}.${TN(nN.opened.at)}`;
      return null === nN.shown ? eN : `${eN}>${nN.shown.why}.${TN(nN.shown.at)}`
    }
    const RN = 3;

    function XN() {
      const NN = (0, VN.l)();
      if (null === NN) return "-";
      if (0 === NN.length) return "none";
      const nN = NN.slice(0, RN).map((NN => `${NN.width}x${NN.height}.${NN.state}.${fN(NN.playedS,1)}`)),
        eN = NN.length - nN.length;
      return nN.join("+") + (eN > 0 ? `+${eN}more` : "")
    }

    function YN(NN) {
      const nN = NN.getElementById(VN.i),
        eN = NN.defaultView;
      if (null === nN || null === eN) return "-";
      const tN = dN(nN, eN),
        ON = HN(eN.getComputedStyle(nN).pointerEvents || "auto"),
        uN = nN.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${LN(nN)}.${tN.display}.${tN.visibility}.${tN.opacity}.${ON}${uN}`
    }
    const gN = 2e3,
      JN = 32,
      iN = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      wN = ".HotBarContainer",
      ZN = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function bN(NN, nN) {
      const eN = NN.getAttribute("src");
      if (null === eN || "" === eN.trim()) return "none";
      try {
        const NN = new URL(eN, nN);
        return "http:" === NN.protocol || "https:" === NN.protocol ? NN.hostname : NN.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function GN(NN) {
      const nN = NN.closest(`#${VN.i}`);
      return null === nN ? "no" : nN === NN ? "self" : "inside"
    }

    function sN(NN, nN) {
      return null !== NN.closest(iN) ? "banner" : null !== nN && nN.contains(NN) ? "app" : "body"
    }

    function cN(NN, nN, eN, tN, ON) {
      var VN, uN, KN;
      if (null === NN || function(NN, nN, eN) {
          return NN === nN || nN.contains(NN) || "hotbar" === eN && null !== NN.closest(ZN)
        }(NN, nN, ON)) return null;
      const FN = NN.ownerDocument.defaultView,
        fN = null === FN || void 0 === FN ? void 0 : FN.getComputedStyle(NN),
        TN = null === FN ? rN : dN(NN, FN),
        RN = "IFRAME" === NN.tagName ? NN : NN.contains(nN) ? null : NN.querySelector("iframe"),
        gN = null === RN || null === FN ? rN : dN(RN, FN);
      var JN;
      return `${ON} covered ${[["trigger",tN],["where",sN(NN,eN)],["tag",NN.tagName.toLowerCase()],["id",HN(NN.id)],["class",HN(null!==(VN=NN.getAttribute("class"))&&void 0!==VN?VN:"")],["z",HN(null!==(uN=null===fN||void 0===fN?void 0:fN.zIndex)&&void 0!==uN?uN:"")],["position",HN(null!==(KN=null===fN||void 0===fN?void 0:fN.position)&&void 0!==KN?KN:"")],["size",LN(NN)],["iframe",null===RN?"-":HN(bN(RN,NN.ownerDocument.baseURI))],["preroll",GN(NN)],["opacity",TN.opacity],["visibility",TN.visibility],["display",TN.display],["frameSize",null===RN?"-":LN(RN)],["frameOpacity",gN.opacity],["frameVisibility",gN.visibility],["frameDisplay",gN.display],...(JN=NN.ownerDocument,[["adEndedAgo",BN()],["adRequestedAgo",jN()],["gate",hN()],["adVideo",XN()],["prerollLayer",YN(JN)]])].map((NN=>{let[nN,eN]=NN;return`${nN}=${eN}`})).join(" ")}`
    }

    function oN(NN) {
      const nN = NN.getBoundingClientRect();
      return 0 === nN.width || 0 === nN.height ? null : {
        x: nN.left + nN.width / 2,
        y: nN.top + nN.height / 2
      }
    }

    function yN(NN, nN) {
      const eN = NN.getBoundingClientRect(),
        tN = nN.getBoundingClientRect();
      return Math.max(eN.left, tN.left) < Math.min(eN.right, tN.right) && Math.max(eN.top, tN.top) < Math.min(eN.bottom, tN.bottom)
    }

    function CN(NN, nN, eN, tN) {
      const ON = NN.getBoundingClientRect();
      return nN >= ON.left - tN && nN <= ON.right + tN && eN >= ON.top - tN && eN <= ON.bottom + tN
    }

    function MN(NN) {
      (0, ON.l)("leavecover", NN)
    }
    const DN = new Set;

    function pN() {
      DN.clear()
    }

    function vN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MN;
      const tN = NN.ownerDocument,
        ON = tN.defaultView;
      if (null === ON) return () => {};
      const VN = (NN, nN, ON, VN) => {
          if (null === NN) return;
          const uN = tN.getElementById("root"),
            KN = `${VN}.${sN(NN,uN)}`,
            HN = cN(NN, nN, uN, ON, VN);
          null === HN || DN.has(KN) || (DN.add(KN), eN(HN))
        },
        uN = eN => {
          const ON = NN.isConnected ? oN(NN) : null;
          null !== ON && VN(tN.elementFromPoint(ON.x, ON.y), NN, eN, nN)
        };
      let KN = null;
      const HN = NN => {
          KN = {
            x: NN.clientX,
            y: NN.clientY
          }
        },
        FN = "inventory" === nN || "chest" === nN,
        fN = (NN, nN, eN) => {
          const tN = oN(nN),
            ON = null !== tN && CN(NN, tN.x, tN.y, 0),
            uN = KN,
            HN = null !== uN && CN(nN, uN.x, uN.y, JN);
          yN(NN, nN) && (ON || HN) && VN(NN, nN, "blurIframe", eN)
        };
      let rN = null;
      const dN = () => {
          rN = setTimeout((() => {
            rN = null;
            const eN = tN.activeElement;
            if ("IFRAME" !== (null === eN || void 0 === eN ? void 0 : eN.tagName) || !NN.isConnected) return;
            fN(eN, NN, nN);
            const ON = FN ? tN.querySelector(wN) : null;
            null !== ON && fN(eN, ON, "hotbar")
          }), 0)
        },
        LN = ON.requestAnimationFrame((() => {
          uN("open")
        })),
        BN = setTimeout((() => {
          uN("recheck")
        }), gN),
        jN = FN ? NN => {
          HN(NN);
          const nN = tN.querySelector(wN);
          null !== nN && CN(nN, NN.clientX, NN.clientY, 0) && VN(tN.elementFromPoint(NN.clientX, NN.clientY), nN, "pointerup" === NN.type ? "pointerup" : "pointerdown", "hotbar")
        } : HN;
      return ON.addEventListener("pointermove", HN, {
        capture: !0,
        passive: !0
      }), ON.addEventListener("pointerdown", jN, {
        capture: !0,
        passive: !0
      }), ON.addEventListener("pointerup", jN, {
        capture: !0,
        passive: !0
      }), ON.addEventListener("blur", dN), () => {
        ON.cancelAnimationFrame(LN), clearTimeout(BN), null !== rN && clearTimeout(rN), ON.removeEventListener("pointermove", HN, {
          capture: !0
        }), ON.removeEventListener("pointerdown", jN, {
          capture: !0
        }), ON.removeEventListener("pointerup", jN, {
          capture: !0
        }), ON.removeEventListener("blur", dN)
      }
    }

    function IN() {
      (0, tN.e)(((NN, nN) => vN(NN, nN)))
    }
  },
  7059: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;

    function ON(NN) {
      tN = NN
    }

    function VN() {
      return tN
    }
  },
  7067: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => XN,
      h: () => rN,
      i: () => ON,
      l: () => dN,
      p: () => TN
    });
    var tN = eN(7071);
    const ON = "preroll",
      VN = "PrerollWaiting",
      uN = 1e4,
      KN = /click the play icon/i,
      HN = 200;
    let FN = 0,
      fN = null;

    function rN() {
      return {
        waiting: FN > 0,
        newest: fN
      }
    }

    function dN() {
      const NN = document.getElementById(ON);
      return null === NN ? null : LN(NN).filter(BN).map((NN => ({
        width: NN.clientWidth,
        height: NN.clientHeight,
        state: NN.ended ? "ended" : jN(NN) ? "playing" : "paused",
        playedS: NN.currentTime
      })))
    }

    function LN(NN) {
      const nN = [...NN.querySelectorAll("video")];
      for (const eN of NN.querySelectorAll("iframe")) {
        let NN = null;
        try {
          NN = eN.contentDocument
        } catch {}
        null !== NN && nN.push(...LN(NN))
      }
      return nN
    }

    function BN(NN) {
      return NN.clientWidth > 1 && NN.clientHeight > 1
    }

    function jN(NN) {
      return !NN.paused && NN.currentTime > 0
    }
    const TN = 6e4,
      hN = 1e3,
      RN = 5e3;

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TN;
      const rN = document.getElementById(ON);
      if (null === rN) return NN(!0), () => {};
      const dN = {
        opened: null,
        shown: null
      };
      fN = dN;
      let XN = !1;
      const YN = NN => {
        XN || (XN = !0, dN.opened = {
          why: NN,
          at: performance.now()
        }, clearTimeout(kN), FN--, 0 === FN && rN.classList.remove(VN))
      };
      let gN = !1;
      const JN = nN => {
          if (gN) return;
          gN = !0, clearInterval(CN), clearTimeout(UN), yN.disconnect(), ZN.clear();
          for (const NN of pN) NN.removeEventListener("resize", DN);
          window.removeEventListener("orientationchange", DN), sN.abort();
          const eN = XN;
          YN(nN), "ended" !== nN && (eN && (dN.shown = {
            why: nN,
            at: performance.now()
          }), NN(!0))
        },
        iN = new WeakSet,
        wN = new WeakSet,
        ZN = new Set,
        bN = NN => {
          yN.observe(NN, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        GN = new WeakSet,
        sN = new AbortController,
        cN = NN => {
          if (gN) return;
          GN.has(NN) || (GN.add(NN), NN.addEventListener("load", (() => {
            cN(NN)
          }), {
            signal: sN.signal
          }));
          let nN = null;
          try {
            nN = NN.contentDocument
          } catch {}
          if (null !== nN && !ZN.has(nN)) {
            ZN.add(nN), bN(nN);
            for (const NN of nN.querySelectorAll("iframe")) cN(NN)
          }
        },
        oN = NN => {
          let nN = !1;
          for (const ON of NN) {
            var eN;
            "characterData" === ON.type && KN.test(null !== (eN = ON.target.textContent) && void 0 !== eN ? eN : "") && (nN = !0), "attributes" === ON.type && (null === ON.oldValue || ON.target.hasAttribute("autoplay") || iN.add(ON.target));
            for (const NN of ON.addedNodes) {
              var tN;
              if (KN.test(null !== (tN = NN.textContent) && void 0 !== tN ? tN : "") && (nN = !0), "IFRAME" === NN.nodeName) cN(NN);
              else if (NN.nodeType === Node.ELEMENT_NODE)
                for (const nN of NN.querySelectorAll("iframe")) cN(nN)
            }
          }
          nN && JN("clickToPlay")
        },
        yN = new MutationObserver(oN);
      bN(rN);
      for (const tN of rN.querySelectorAll("iframe")) cN(tN);
      FN++, rN.classList.add(VN);
      const CN = setInterval((() => {
        if (oN(yN.takeRecords()), !gN) {
          for (const NN of rN.querySelectorAll("iframe")) cN(NN);
          if ((0, tN.b)(rN)) JN("frame");
          else
            for (const NN of LN(rN))
              if (NN.autoplay ? wN.add(NN) : wN.has(NN) && iN.add(NN), BN(NN) && (jN(NN) || iN.has(NN) && !NN.autoplay)) return void JN("video")
        }
      }), HN);
      let MN = -1 / 0;
      const DN = () => {
          MN = Date.now()
        },
        pN = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const tN of pN) tN.addEventListener("resize", DN);
      window.addEventListener("orientationchange", DN);
      const vN = Date.now(),
        IN = vN + nN + RN,
        SN = () => {
          const nN = MN + hN - Date.now();
          nN > 0 && Date.now() < IN ? kN = setTimeout(SN, Math.min(nN, IN - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-vN)/1e3}s, letting it take clicks`), YN("bound"), NN(!1))
        };
      let kN = setTimeout(SN, nN);
      const UN = setTimeout((() => {
        JN("ended")
      }), Math.max(nN, eN));
      return () => {
        JN("ended")
      }
    }
  },
  7071: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      c: () => VN,
      d: () => tN
    });
    const tN = .05,
      ON = .25;

    function VN(NN, nN) {
      const eN = Number.parseFloat(nN.getComputedStyle(NN).opacity);
      return Number.isNaN(eN) ? 1 : eN
    }

    function uN(NN, nN, eN) {
      let tN = 1,
        ON = NN;
      for (; null !== ON;) tN *= VN(ON, eN), ON = ON === nN ? null : ON.parentElement;
      return tN
    }

    function KN(NN) {
      const nN = NN.ownerDocument.defaultView;
      if (null === nN) return !1;
      const eN = nN.innerWidth * nN.innerHeight * ON;
      for (const ON of NN.querySelectorAll("iframe")) {
        var VN;
        if (!(ON.clientWidth * ON.clientHeight < eN || !1 === (null === (VN = ON.checkVisibility) || void 0 === VN ? void 0 : VN.call(ON, {
            visibilityProperty: !0
          }))) && uN(ON, NN, nN) >= tN) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);