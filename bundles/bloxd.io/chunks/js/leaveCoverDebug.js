export const id = 56;
export const ids = [56];
export const modules = {
  7606: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      HOTBAR_SELECTOR: () => dw,
      POINTER_MARGIN_PX: () => Aw,
      RECHECK_MS: () => aw,
      iframeHost: () => qw,
      isNear: () => Yw,
      leaveCoverLine: () => fw,
      overlaps: () => zw,
      resetLeaveCoverDebugForTest: () => kw,
      startLeaveCoverDebug: () => Gw,
      startLeaveCoverProbe: () => xw,
      whereIs: () => mw
    });
    var Fw = Uw(7608),
      Dw = Uw(1691),
      uw = Uw(7617),
      jw = Uw(2337);
    const pw = 80;

    function ow(ww) {
      const Pw = ww.trim().replace(/[\s=]+/g, ".").slice(0, pw);
      return "" === Pw ? "-" : Pw
    }

    function Lw(ww) {
      const Pw = Number.parseFloat(ww.opacity);
      return Number.isNaN(Pw) ? 1 : Pw
    }

    function Kw(ww, Pw) {
      return String(Number(ww.toFixed(Pw)))
    }
    const tw = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function ew(ww, Pw) {
      const Uw = Pw.getComputedStyle(ww);
      let Fw = Lw(Uw);
      for (let Dw = ww.parentElement; null !== Dw; Dw = Dw.parentElement) Fw *= Lw(Pw.getComputedStyle(Dw));
      return {
        opacity: `${ow(Uw.opacity)}/${Kw(Fw,2)}`,
        visibility: ow(Uw.visibility),
        display: ow(Uw.display)
      }
    }

    function Qw(ww) {
      const Pw = ww.getBoundingClientRect();
      return `${Math.round(Pw.width)}x${Math.round(Pw.height)}`
    }

    function hw() {
      if ((0, jw.h)()) return "showing";
      const ww = (0, jw.d)();
      return null === ww ? "-" : Zw(ww.endedAt)
    }

    function Ew() {
      const ww = (0, jw.t)();
      return null === ww ? "-" : Kw(ww / 1e3, 1)
    }

    function Zw(ww) {
      return Kw(Math.max(0, performance.now() - ww) / 1e3, 1)
    }

    function gw() {
      const {
        waiting: ww,
        newest: Pw
      } = (0, uw.f)();
      if (ww) return "waiting";
      if (null === Pw || null === Pw.opened) return "-";
      const Uw = `${Pw.opened.why}.${Zw(Pw.opened.at)}`;
      return null === Pw.shown ? Uw : `${Uw}>${Pw.shown.why}.${Zw(Pw.shown.at)}`
    }
    const Ww = 3;

    function nw() {
      const ww = (0, uw.m)();
      if (null === ww) return "-";
      if (0 === ww.length) return "none";
      const Pw = ww.slice(0, Ww).map((ww => `${ww.width}x${ww.height}.${ww.state}.${Kw(ww.playedS,1)}`)),
        Uw = ww.length - Pw.length;
      return Pw.join("+") + (Uw > 0 ? `+${Uw}more` : "")
    }

    function sw(ww) {
      const Pw = ww.getElementById(uw.i),
        Uw = ww.defaultView;
      if (null === Pw || null === Uw) return "-";
      const Fw = ew(Pw, Uw),
        Dw = ow(Uw.getComputedStyle(Pw).pointerEvents || "auto"),
        jw = Pw.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${Qw(Pw)}.${Fw.display}.${Fw.visibility}.${Fw.opacity}.${Dw}${jw}`
    }
    const aw = 2e3,
      Aw = 32,
      lw = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      dw = ".HotBarContainer",
      Hw = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function qw(ww, Pw) {
      const Uw = ww.getAttribute("src");
      if (null === Uw || "" === Uw.trim()) return "none";
      try {
        const ww = new URL(Uw, Pw);
        return "http:" === ww.protocol || "https:" === ww.protocol ? ww.hostname : ww.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Mw(ww) {
      const Pw = ww.closest(`#${uw.i}`);
      return null === Pw ? "no" : Pw === ww ? "self" : "inside"
    }

    function mw(ww, Pw) {
      return null !== ww.closest(lw) ? "banner" : null !== Pw && Pw.contains(ww) ? "app" : "body"
    }

    function fw(ww, Pw, Uw, Fw, Dw) {
      var uw, jw, pw;
      if (null === ww || function(ww, Pw, Uw) {
          return ww === Pw || Pw.contains(ww) || "hotbar" === Uw && null !== ww.closest(Hw)
        }(ww, Pw, Dw)) return null;
      const Lw = ww.ownerDocument.defaultView,
        Kw = null === Lw || void 0 === Lw ? void 0 : Lw.getComputedStyle(ww),
        Zw = null === Lw ? tw : ew(ww, Lw),
        Ww = "IFRAME" === ww.tagName ? ww : ww.contains(Pw) ? null : ww.querySelector("iframe"),
        aw = null === Ww || null === Lw ? tw : ew(Ww, Lw);
      var Aw;
      return `${Dw} covered ${[["trigger",Fw],["where",mw(ww,Uw)],["tag",ww.tagName.toLowerCase()],["id",ow(ww.id)],["class",ow(null!==(uw=ww.getAttribute("class"))&&void 0!==uw?uw:"")],["z",ow(null!==(jw=null===Kw||void 0===Kw?void 0:Kw.zIndex)&&void 0!==jw?jw:"")],["position",ow(null!==(pw=null===Kw||void 0===Kw?void 0:Kw.position)&&void 0!==pw?pw:"")],["size",Qw(ww)],["iframe",null===Ww?"-":ow(qw(Ww,ww.ownerDocument.baseURI))],["preroll",Mw(ww)],["opacity",Zw.opacity],["visibility",Zw.visibility],["display",Zw.display],["frameSize",null===Ww?"-":Qw(Ww)],["frameOpacity",aw.opacity],["frameVisibility",aw.visibility],["frameDisplay",aw.display],...(Aw=ww.ownerDocument,[["adEndedAgo",hw()],["adRequestedAgo",Ew()],["gate",gw()],["adVideo",nw()],["prerollLayer",sw(Aw)]])].map((ww=>{let[Pw,Uw]=ww;return`${Pw}=${Uw}`})).join(" ")}`
    }

    function Bw(ww) {
      const Pw = ww.getBoundingClientRect();
      return 0 === Pw.width || 0 === Pw.height ? null : {
        x: Pw.left + Pw.width / 2,
        y: Pw.top + Pw.height / 2
      }
    }

    function zw(ww, Pw) {
      const Uw = ww.getBoundingClientRect(),
        Fw = Pw.getBoundingClientRect();
      return Math.max(Uw.left, Fw.left) < Math.min(Uw.right, Fw.right) && Math.max(Uw.top, Fw.top) < Math.min(Uw.bottom, Fw.bottom)
    }

    function Yw(ww, Pw, Uw, Fw) {
      const Dw = ww.getBoundingClientRect();
      return Pw >= Dw.left - Fw && Pw <= Dw.right + Fw && Uw >= Dw.top - Fw && Uw <= Dw.bottom + Fw
    }

    function Sw(ww) {
      (0, Dw.i)("leavecover", ww)
    }
    const iw = new Set;

    function kw() {
      iw.clear()
    }

    function xw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sw;
      const Fw = ww.ownerDocument,
        Dw = Fw.defaultView;
      if (null === Dw) return () => {};
      const uw = (ww, Pw, Dw, uw) => {
          if (null === ww) return;
          const jw = Fw.getElementById("root"),
            pw = `${uw}.${mw(ww,jw)}`,
            ow = fw(ww, Pw, jw, Dw, uw);
          null === ow || iw.has(pw) || (iw.add(pw), Uw(ow))
        },
        jw = Uw => {
          const Dw = ww.isConnected ? Bw(ww) : null;
          null !== Dw && uw(Fw.elementFromPoint(Dw.x, Dw.y), ww, Uw, Pw)
        };
      let pw = null;
      const ow = ww => {
          pw = {
            x: ww.clientX,
            y: ww.clientY
          }
        },
        Lw = "inventory" === Pw || "chest" === Pw,
        Kw = (ww, Pw, Uw) => {
          const Fw = Bw(Pw),
            Dw = null !== Fw && Yw(ww, Fw.x, Fw.y, 0),
            jw = pw,
            ow = null !== jw && Yw(Pw, jw.x, jw.y, Aw);
          zw(ww, Pw) && (Dw || ow) && uw(ww, Pw, "blurIframe", Uw)
        };
      let tw = null;
      const ew = () => {
          tw = setTimeout((() => {
            tw = null;
            const Uw = Fw.activeElement;
            if ("IFRAME" !== (null === Uw || void 0 === Uw ? void 0 : Uw.tagName) || !ww.isConnected) return;
            Kw(Uw, ww, Pw);
            const Dw = Lw ? Fw.querySelector(dw) : null;
            null !== Dw && Kw(Uw, Dw, "hotbar")
          }), 0)
        },
        Qw = Dw.requestAnimationFrame((() => {
          jw("open")
        })),
        hw = setTimeout((() => {
          jw("recheck")
        }), aw),
        Ew = Lw ? ww => {
          ow(ww);
          const Pw = Fw.querySelector(dw);
          null !== Pw && Yw(Pw, ww.clientX, ww.clientY, 0) && uw(Fw.elementFromPoint(ww.clientX, ww.clientY), Pw, "pointerup" === ww.type ? "pointerup" : "pointerdown", "hotbar")
        } : ow;
      return Dw.addEventListener("pointermove", ow, {
        capture: !0,
        passive: !0
      }), Dw.addEventListener("pointerdown", Ew, {
        capture: !0,
        passive: !0
      }), Dw.addEventListener("pointerup", Ew, {
        capture: !0,
        passive: !0
      }), Dw.addEventListener("blur", ew), () => {
        Dw.cancelAnimationFrame(Qw), clearTimeout(hw), null !== tw && clearTimeout(tw), Dw.removeEventListener("pointermove", ow, {
          capture: !0
        }), Dw.removeEventListener("pointerdown", Ew, {
          capture: !0
        }), Dw.removeEventListener("pointerup", Ew, {
          capture: !0
        }), Dw.removeEventListener("blur", ew)
      }
    }

    function Gw() {
      (0, Fw.f)(((ww, Pw) => xw(ww, Pw)))
    }
  },
  7608: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      f: () => Dw
    });
    let Fw = null;

    function Dw(ww) {
      Fw = ww
    }

    function uw() {
      return Fw
    }
  },
  7617: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => nw,
      f: () => tw,
      i: () => Dw,
      m: () => ew,
      o: () => Zw
    });
    var Fw = Uw(7622);
    const Dw = "preroll",
      uw = "PrerollWaiting",
      jw = 1e4,
      pw = /click the play icon/i,
      ow = 200;
    let Lw = 0,
      Kw = null;

    function tw() {
      return {
        waiting: Lw > 0,
        newest: Kw
      }
    }

    function ew() {
      const ww = document.getElementById(Dw);
      return null === ww ? null : Qw(ww).filter(hw).map((ww => ({
        width: ww.clientWidth,
        height: ww.clientHeight,
        state: ww.ended ? "ended" : Ew(ww) ? "playing" : "paused",
        playedS: ww.currentTime
      })))
    }

    function Qw(ww) {
      const Pw = [...ww.querySelectorAll("video")];
      for (const Uw of ww.querySelectorAll("iframe")) {
        let ww = null;
        try {
          ww = Uw.contentDocument
        } catch {}
        null !== ww && Pw.push(...Qw(ww))
      }
      return Pw
    }

    function hw(ww) {
      return ww.clientWidth > 1 && ww.clientHeight > 1
    }

    function Ew(ww) {
      return !ww.paused && ww.currentTime > 0
    }
    const Zw = 6e4,
      gw = 1e3,
      Ww = 5e3;

    function nw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jw,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zw;
      const tw = document.getElementById(Dw);
      if (null === tw) return ww(!0), () => {};
      const ew = {
        opened: null,
        shown: null
      };
      Kw = ew;
      let nw = !1;
      const sw = ww => {
        nw || (nw = !0, ew.opened = {
          why: ww,
          at: performance.now()
        }, clearTimeout(Cw), Lw--, 0 === Lw && tw.classList.remove(uw))
      };
      let aw = !1;
      const Aw = Pw => {
          if (aw) return;
          aw = !0, clearInterval(Yw), clearTimeout(yw), zw.disconnect(), Hw.clear();
          for (const ww of kw) ww.removeEventListener("resize", iw);
          window.removeEventListener("orientationchange", iw), mw.abort();
          const Uw = nw;
          sw(Pw), "ended" !== Pw && (Uw && (ew.shown = {
            why: Pw,
            at: performance.now()
          }), ww(!0))
        },
        lw = new WeakSet,
        dw = new WeakSet,
        Hw = new Set,
        qw = ww => {
          zw.observe(ww, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Mw = new WeakSet,
        mw = new AbortController,
        fw = ww => {
          if (aw) return;
          Mw.has(ww) || (Mw.add(ww), ww.addEventListener("load", (() => {
            fw(ww)
          }), {
            signal: mw.signal
          }));
          let Pw = null;
          try {
            Pw = ww.contentDocument
          } catch {}
          if (null !== Pw && !Hw.has(Pw)) {
            Hw.add(Pw), qw(Pw);
            for (const ww of Pw.querySelectorAll("iframe")) fw(ww)
          }
        },
        Bw = ww => {
          let Pw = !1;
          for (const Dw of ww) {
            var Uw;
            "characterData" === Dw.type && pw.test(null !== (Uw = Dw.target.textContent) && void 0 !== Uw ? Uw : "") && (Pw = !0), "attributes" === Dw.type && (null === Dw.oldValue || Dw.target.hasAttribute("autoplay") || lw.add(Dw.target));
            for (const ww of Dw.addedNodes) {
              var Fw;
              if (pw.test(null !== (Fw = ww.textContent) && void 0 !== Fw ? Fw : "") && (Pw = !0), "IFRAME" === ww.nodeName) fw(ww);
              else if (ww.nodeType === Node.ELEMENT_NODE)
                for (const Pw of ww.querySelectorAll("iframe")) fw(Pw)
            }
          }
          Pw && Aw("clickToPlay")
        },
        zw = new MutationObserver(Bw);
      qw(tw);
      for (const Fw of tw.querySelectorAll("iframe")) fw(Fw);
      Lw++, tw.classList.add(uw);
      const Yw = setInterval((() => {
        if (Bw(zw.takeRecords()), !aw) {
          for (const ww of tw.querySelectorAll("iframe")) fw(ww);
          if ((0, Fw.e)(tw)) Aw("frame");
          else
            for (const ww of Qw(tw))
              if (ww.autoplay ? dw.add(ww) : dw.has(ww) && lw.add(ww), hw(ww) && (Ew(ww) || lw.has(ww) && !ww.autoplay)) return void Aw("video")
        }
      }), ow);
      let Sw = -1 / 0;
      const iw = () => {
          Sw = Date.now()
        },
        kw = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Fw of kw) Fw.addEventListener("resize", iw);
      window.addEventListener("orientationchange", iw);
      const xw = Date.now(),
        Gw = xw + Pw + Ww,
        vw = () => {
          const Pw = Sw + gw - Date.now();
          Pw > 0 && Date.now() < Gw ? Cw = setTimeout(vw, Math.min(Pw, Gw - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-xw)/1e3}s, letting it take clicks`), sw("bound"), ww(!1))
        };
      let Cw = setTimeout(vw, Pw);
      const yw = setTimeout((() => {
        Aw("ended")
      }), Math.max(Pw, Uw));
      return () => {
        Aw("ended")
      }
    }
  },
  7622: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      g: () => uw,
      j: () => Fw
    });
    const Fw = .05,
      Dw = .25;

    function uw(ww, Pw) {
      const Uw = Number.parseFloat(Pw.getComputedStyle(ww).opacity);
      return Number.isNaN(Uw) ? 1 : Uw
    }

    function jw(ww, Pw, Uw) {
      let Fw = 1,
        Dw = ww;
      for (; null !== Dw;) Fw *= uw(Dw, Uw), Dw = Dw === Pw ? null : Dw.parentElement;
      return Fw
    }

    function pw(ww) {
      const Pw = ww.ownerDocument.defaultView;
      if (null === Pw) return !1;
      const Uw = Pw.innerWidth * Pw.innerHeight * Dw;
      for (const Dw of ww.querySelectorAll("iframe")) {
        var uw;
        if (!(Dw.clientWidth * Dw.clientHeight < Uw || !1 === (null === (uw = Dw.checkVisibility) || void 0 === uw ? void 0 : uw.call(Dw, {
            visibilityProperty: !0
          }))) && jw(Dw, ww, Pw) >= Fw) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);