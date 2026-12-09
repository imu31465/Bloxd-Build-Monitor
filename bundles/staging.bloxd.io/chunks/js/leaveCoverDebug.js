export const id = 50;
export const ids = [50];
export const modules = {
  7008: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      HOTBAR_SELECTOR: () => Dt,
      POINTER_MARGIN_PX: () => Yt,
      RECHECK_MS: () => Qt,
      iframeHost: () => Ct,
      isNear: () => Wt,
      leaveCoverLine: () => Xt,
      overlaps: () => dt,
      resetLeaveCoverDebugForTest: () => gt,
      startLeaveCoverDebug: () => nt,
      startLeaveCoverProbe: () => Ft,
      whereIs: () => lt
    });
    var Lt = ht(7015),
      Rt = ht(2792),
      At = ht(7023),
      bt = ht(2141);
    const Ut = 80;

    function Gt(tt) {
      const pt = tt.trim().replace(/[\s=]+/g, ".").slice(0, Ut);
      return "" === pt ? "-" : pt
    }

    function et(tt) {
      const pt = Number.parseFloat(tt.opacity);
      return Number.isNaN(pt) ? 1 : pt
    }

    function kt(tt, pt) {
      return String(Number(tt.toFixed(pt)))
    }
    const mt = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Tt(tt, pt) {
      const ht = pt.getComputedStyle(tt);
      let Lt = et(ht);
      for (let Rt = tt.parentElement; null !== Rt; Rt = Rt.parentElement) Lt *= et(pt.getComputedStyle(Rt));
      return {
        opacity: `${Gt(ht.opacity)}/${kt(Lt,2)}`,
        visibility: Gt(ht.visibility),
        display: Gt(ht.display)
      }
    }

    function Ot(tt) {
      const pt = tt.getBoundingClientRect();
      return `${Math.round(pt.width)}x${Math.round(pt.height)}`
    }

    function rt() {
      if ((0, bt.g)()) return "showing";
      const tt = (0, bt.c)();
      return null === tt ? "-" : Kt(tt.endedAt)
    }

    function ft() {
      const tt = (0, bt.o)();
      return null === tt ? "-" : kt(tt / 1e3, 1)
    }

    function Kt(tt) {
      return kt(Math.max(0, performance.now() - tt) / 1e3, 1)
    }

    function it() {
      const {
        waiting: tt,
        newest: pt
      } = (0, At.g)();
      if (tt) return "waiting";
      if (null === pt || null === pt.opened) return "-";
      const ht = `${pt.opened.why}.${Kt(pt.opened.at)}`;
      return null === pt.shown ? ht : `${ht}>${pt.shown.why}.${Kt(pt.shown.at)}`
    }
    const qt = 3;

    function ot() {
      const tt = (0, At.m)();
      if (null === tt) return "-";
      if (0 === tt.length) return "none";
      const pt = tt.slice(0, qt).map((tt => `${tt.width}x${tt.height}.${tt.state}.${kt(tt.playedS,1)}`)),
        ht = tt.length - pt.length;
      return pt.join("+") + (ht > 0 ? `+${ht}more` : "")
    }

    function It(tt) {
      const pt = tt.getElementById(At.k),
        ht = tt.defaultView;
      if (null === pt || null === ht) return "-";
      const Lt = Tt(pt, ht),
        Rt = Gt(ht.getComputedStyle(pt).pointerEvents || "auto"),
        bt = pt.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${Ot(pt)}.${Lt.display}.${Lt.visibility}.${Lt.opacity}.${Rt}${bt}`
    }
    const Qt = 2e3,
      Yt = 32,
      Bt = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      Dt = ".HotBarContainer",
      Mt = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Ct(tt, pt) {
      const ht = tt.getAttribute("src");
      if (null === ht || "" === ht.trim()) return "none";
      try {
        const tt = new URL(ht, pt);
        return "http:" === tt.protocol || "https:" === tt.protocol ? tt.hostname : tt.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function jt(tt) {
      const pt = tt.closest(`#${At.k}`);
      return null === pt ? "no" : pt === tt ? "self" : "inside"
    }

    function lt(tt, pt) {
      return null !== tt.closest(Bt) ? "banner" : null !== pt && pt.contains(tt) ? "app" : "body"
    }

    function Xt(tt, pt, ht, Lt, Rt) {
      var At, bt, Ut;
      if (null === tt || function(tt, pt, ht) {
          return tt === pt || pt.contains(tt) || "hotbar" === ht && null !== tt.closest(Mt)
        }(tt, pt, Rt)) return null;
      const et = tt.ownerDocument.defaultView,
        kt = null === et || void 0 === et ? void 0 : et.getComputedStyle(tt),
        Kt = null === et ? mt : Tt(tt, et),
        qt = "IFRAME" === tt.tagName ? tt : tt.contains(pt) ? null : tt.querySelector("iframe"),
        Qt = null === qt || null === et ? mt : Tt(qt, et);
      var Yt;
      return `${Rt} covered ${[["trigger",Lt],["where",lt(tt,ht)],["tag",tt.tagName.toLowerCase()],["id",Gt(tt.id)],["class",Gt(null!==(At=tt.getAttribute("class"))&&void 0!==At?At:"")],["z",Gt(null!==(bt=null===kt||void 0===kt?void 0:kt.zIndex)&&void 0!==bt?bt:"")],["position",Gt(null!==(Ut=null===kt||void 0===kt?void 0:kt.position)&&void 0!==Ut?Ut:"")],["size",Ot(tt)],["iframe",null===qt?"-":Gt(Ct(qt,tt.ownerDocument.baseURI))],["preroll",jt(tt)],["opacity",Kt.opacity],["visibility",Kt.visibility],["display",Kt.display],["frameSize",null===qt?"-":Ot(qt)],["frameOpacity",Qt.opacity],["frameVisibility",Qt.visibility],["frameDisplay",Qt.display],...(Yt=tt.ownerDocument,[["adEndedAgo",rt()],["adRequestedAgo",ft()],["gate",it()],["adVideo",ot()],["prerollLayer",It(Yt)]])].map((tt=>{let[pt,ht]=tt;return`${pt}=${ht}`})).join(" ")}`
    }

    function st(tt) {
      const pt = tt.getBoundingClientRect();
      return 0 === pt.width || 0 === pt.height ? null : {
        x: pt.left + pt.width / 2,
        y: pt.top + pt.height / 2
      }
    }

    function dt(tt, pt) {
      const ht = tt.getBoundingClientRect(),
        Lt = pt.getBoundingClientRect();
      return Math.max(ht.left, Lt.left) < Math.min(ht.right, Lt.right) && Math.max(ht.top, Lt.top) < Math.min(ht.bottom, Lt.bottom)
    }

    function Wt(tt, pt, ht, Lt) {
      const Rt = tt.getBoundingClientRect();
      return pt >= Rt.left - Lt && pt <= Rt.right + Lt && ht >= Rt.top - Lt && ht <= Rt.bottom + Lt
    }

    function ut(tt) {
      (0, Rt.j)("leavecover", tt)
    }
    const Pt = new Set;

    function gt() {
      Pt.clear()
    }

    function Ft(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ut;
      const Lt = tt.ownerDocument,
        Rt = Lt.defaultView;
      if (null === Rt) return () => {};
      const At = (tt, pt, Rt, At) => {
          if (null === tt) return;
          const bt = Lt.getElementById("root"),
            Ut = `${At}.${lt(tt,bt)}`,
            Gt = Xt(tt, pt, bt, Rt, At);
          null === Gt || Pt.has(Ut) || (Pt.add(Ut), ht(Gt))
        },
        bt = ht => {
          const Rt = tt.isConnected ? st(tt) : null;
          null !== Rt && At(Lt.elementFromPoint(Rt.x, Rt.y), tt, ht, pt)
        };
      let Ut = null;
      const Gt = tt => {
          Ut = {
            x: tt.clientX,
            y: tt.clientY
          }
        },
        et = "inventory" === pt || "chest" === pt,
        kt = (tt, pt, ht) => {
          const Lt = st(pt),
            Rt = null !== Lt && Wt(tt, Lt.x, Lt.y, 0),
            bt = Ut,
            Gt = null !== bt && Wt(pt, bt.x, bt.y, Yt);
          dt(tt, pt) && (Rt || Gt) && At(tt, pt, "blurIframe", ht)
        };
      let mt = null;
      const Tt = () => {
          mt = setTimeout((() => {
            mt = null;
            const ht = Lt.activeElement;
            if ("IFRAME" !== (null === ht || void 0 === ht ? void 0 : ht.tagName) || !tt.isConnected) return;
            kt(ht, tt, pt);
            const Rt = et ? Lt.querySelector(Dt) : null;
            null !== Rt && kt(ht, Rt, "hotbar")
          }), 0)
        },
        Ot = Rt.requestAnimationFrame((() => {
          bt("open")
        })),
        rt = setTimeout((() => {
          bt("recheck")
        }), Qt),
        ft = et ? tt => {
          Gt(tt);
          const pt = Lt.querySelector(Dt);
          null !== pt && Wt(pt, tt.clientX, tt.clientY, 0) && At(Lt.elementFromPoint(tt.clientX, tt.clientY), pt, "pointerup" === tt.type ? "pointerup" : "pointerdown", "hotbar")
        } : Gt;
      return Rt.addEventListener("pointermove", Gt, {
        capture: !0,
        passive: !0
      }), Rt.addEventListener("pointerdown", ft, {
        capture: !0,
        passive: !0
      }), Rt.addEventListener("pointerup", ft, {
        capture: !0,
        passive: !0
      }), Rt.addEventListener("blur", Tt), () => {
        Rt.cancelAnimationFrame(Ot), clearTimeout(rt), null !== mt && clearTimeout(mt), Rt.removeEventListener("pointermove", Gt, {
          capture: !0
        }), Rt.removeEventListener("pointerdown", ft, {
          capture: !0
        }), Rt.removeEventListener("pointerup", ft, {
          capture: !0
        }), Rt.removeEventListener("blur", Tt)
      }
    }

    function nt() {
      (0, Lt.f)(((tt, pt) => Ft(tt, pt)))
    }
  },
  7015: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      f: () => Rt
    });
    let Lt = null;

    function Rt(tt) {
      Lt = tt
    }

    function At() {
      return Lt
    }
  },
  7023: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => ot,
      g: () => mt,
      k: () => Rt,
      m: () => Tt,
      q: () => Kt
    });
    var Lt = ht(7030);
    const Rt = "preroll",
      At = "PrerollWaiting",
      bt = 1e4,
      Ut = /click the play icon/i,
      Gt = 200;
    let et = 0,
      kt = null;

    function mt() {
      return {
        waiting: et > 0,
        newest: kt
      }
    }

    function Tt() {
      const tt = document.getElementById(Rt);
      return null === tt ? null : Ot(tt).filter(rt).map((tt => ({
        width: tt.clientWidth,
        height: tt.clientHeight,
        state: tt.ended ? "ended" : ft(tt) ? "playing" : "paused",
        playedS: tt.currentTime
      })))
    }

    function Ot(tt) {
      const pt = [...tt.querySelectorAll("video")];
      for (const ht of tt.querySelectorAll("iframe")) {
        let tt = null;
        try {
          tt = ht.contentDocument
        } catch {}
        null !== tt && pt.push(...Ot(tt))
      }
      return pt
    }

    function rt(tt) {
      return tt.clientWidth > 1 && tt.clientHeight > 1
    }

    function ft(tt) {
      return !tt.paused && tt.currentTime > 0
    }
    const Kt = 6e4,
      it = 1e3,
      qt = 5e3;

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kt;
      const mt = document.getElementById(Rt);
      if (null === mt) return tt(!0), () => {};
      const Tt = {
        opened: null,
        shown: null
      };
      kt = Tt;
      let ot = !1;
      const It = tt => {
        ot || (ot = !0, Tt.opened = {
          why: tt,
          at: performance.now()
        }, clearTimeout(Zt), et--, 0 === et && mt.classList.remove(At))
      };
      let Qt = !1;
      const Yt = pt => {
          if (Qt) return;
          Qt = !0, clearInterval(Wt), clearTimeout(yt), dt.disconnect(), Mt.clear();
          for (const tt of gt) tt.removeEventListener("resize", Pt);
          window.removeEventListener("orientationchange", Pt), lt.abort();
          const ht = ot;
          It(pt), "ended" !== pt && (ht && (Tt.shown = {
            why: pt,
            at: performance.now()
          }), tt(!0))
        },
        Bt = new WeakSet,
        Dt = new WeakSet,
        Mt = new Set,
        Ct = tt => {
          dt.observe(tt, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        jt = new WeakSet,
        lt = new AbortController,
        Xt = tt => {
          if (Qt) return;
          jt.has(tt) || (jt.add(tt), tt.addEventListener("load", (() => {
            Xt(tt)
          }), {
            signal: lt.signal
          }));
          let pt = null;
          try {
            pt = tt.contentDocument
          } catch {}
          if (null !== pt && !Mt.has(pt)) {
            Mt.add(pt), Ct(pt);
            for (const tt of pt.querySelectorAll("iframe")) Xt(tt)
          }
        },
        st = tt => {
          let pt = !1;
          for (const Rt of tt) {
            var ht;
            "characterData" === Rt.type && Ut.test(null !== (ht = Rt.target.textContent) && void 0 !== ht ? ht : "") && (pt = !0), "attributes" === Rt.type && (null === Rt.oldValue || Rt.target.hasAttribute("autoplay") || Bt.add(Rt.target));
            for (const tt of Rt.addedNodes) {
              var Lt;
              if (Ut.test(null !== (Lt = tt.textContent) && void 0 !== Lt ? Lt : "") && (pt = !0), "IFRAME" === tt.nodeName) Xt(tt);
              else if (tt.nodeType === Node.ELEMENT_NODE)
                for (const pt of tt.querySelectorAll("iframe")) Xt(pt)
            }
          }
          pt && Yt("clickToPlay")
        },
        dt = new MutationObserver(st);
      Ct(mt);
      for (const Lt of mt.querySelectorAll("iframe")) Xt(Lt);
      et++, mt.classList.add(At);
      const Wt = setInterval((() => {
        if (st(dt.takeRecords()), !Qt) {
          for (const tt of mt.querySelectorAll("iframe")) Xt(tt);
          if ((0, Lt.d)(mt)) Yt("frame");
          else
            for (const tt of Ot(mt))
              if (tt.autoplay ? Dt.add(tt) : Dt.has(tt) && Bt.add(tt), rt(tt) && (ft(tt) || Bt.has(tt) && !tt.autoplay)) return void Yt("video")
        }
      }), Gt);
      let ut = -1 / 0;
      const Pt = () => {
          ut = Date.now()
        },
        gt = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Lt of gt) Lt.addEventListener("resize", Pt);
      window.addEventListener("orientationchange", Pt);
      const Ft = Date.now(),
        nt = Ft + pt + qt,
        vt = () => {
          const pt = ut + it - Date.now();
          pt > 0 && Date.now() < nt ? Zt = setTimeout(vt, Math.min(pt, nt - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Ft)/1e3}s, letting it take clicks`), It("bound"), tt(!1))
        };
      let Zt = setTimeout(vt, pt);
      const yt = setTimeout((() => {
        Yt("ended")
      }), Math.max(pt, ht));
      return () => {
        Yt("ended")
      }
    }
  },
  7030: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      e: () => At,
      f: () => Lt
    });
    const Lt = .05,
      Rt = .25;

    function At(tt, pt) {
      const ht = Number.parseFloat(pt.getComputedStyle(tt).opacity);
      return Number.isNaN(ht) ? 1 : ht
    }

    function bt(tt, pt, ht) {
      let Lt = 1,
        Rt = tt;
      for (; null !== Rt;) Lt *= At(Rt, ht), Rt = Rt === pt ? null : Rt.parentElement;
      return Lt
    }

    function Ut(tt) {
      const pt = tt.ownerDocument.defaultView;
      if (null === pt) return !1;
      const ht = pt.innerWidth * pt.innerHeight * Rt;
      for (const Rt of tt.querySelectorAll("iframe")) {
        var At;
        if (!(Rt.clientWidth * Rt.clientHeight < ht || !1 === (null === (At = Rt.checkVisibility) || void 0 === At ? void 0 : At.call(Rt, {
            visibilityProperty: !0
          }))) && bt(Rt, tt, pt) >= Lt) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);