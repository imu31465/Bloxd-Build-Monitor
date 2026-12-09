export const id = 103;
export const ids = [103];
export const modules = {
  9106: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      AdinPlaySdkAdaptor: () => Kt
    });
    var Lt = ht(1608),
      Rt = ht(1398),
      At = ht(870),
      bt = ht(5349),
      Ut = ht(5354);

    function Gt(tt) {
      let pt = 0;
      tt("addEventListener", 2, ((tt, ht) => {
        if (!ht) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === tt.gdprApplies && (0, bt.noteNoGdprChoiceComing)();
        const Lt = function(tt) {
          const pt = "useractioncomplete" === tt.eventStatus || "tcloaded" === tt.eventStatus && !!tt.tcString;
          return tt.gdprApplies && pt ? Ut.b.every((pt => !0 === tt.purpose.consents[pt])) : null
        }(tt);
        if (null === Lt) return;
        const Rt = ++pt;
        if (!Lt) return void(0, bt.updateAnalyticsConsent)(!1);
        const At = window.__tcfapi;
        At ? At("getNonIABVendorConsents", 2, ((tt, ht) => {
          var Lt;
          Rt === pt && (0, bt.updateAnalyticsConsent)(ht && !0 === (null === (Lt = tt.nonIabVendorConsents) || void 0 === Lt ? void 0 : Lt[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var et = ht(7023),
      kt = ht(7030),
      mt = ht(2141);
    const Tt = "data-preroll-unseen";

    function Ot() {
      const tt = document.getElementById(et.k);
      if (null === tt) return () => {};
      let pt = !1,
        ht = null;
      const Lt = () => {
          if (pt) return;
          ! function(tt) {
            const pt = tt.ownerDocument.defaultView;
            if (null === pt) return;
            const ht = (tt, Lt) => {
              const Rt = Lt * (0, kt.e)(tt, pt),
                At = Rt < kt.f;
              At !== tt.hasAttribute(Tt) && (At ? tt.setAttribute(Tt, "") : tt.removeAttribute(Tt));
              for (const pt of tt.children) ht(pt, Rt)
            };
            ht(tt, 1)
          }(tt);
          const Rt = null !== tt.firstElementChild && function() {
            if ((0, mt.g)()) return !0;
            const tt = (0, mt.c)();
            return null !== tt && performance.now() - tt.endedAt < 5e3
          }();
          Rt && null === ht ? ht = setInterval(Lt, 250) : Rt || null === ht || (clearInterval(ht), ht = null)
        },
        Rt = new MutationObserver(Lt);
      return Rt.observe(tt, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, mt.n)(Lt), Lt(), () => {
        pt = !0, Rt.disconnect(), null !== ht && clearInterval(ht)
      }
    }
    const rt = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      ft = et.q;
    class Kt extends Lt.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = rt, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, At.canonicaliseZonesWhenIdle)(rt), (0, bt.setUpGtag)({
            tcfCmp: !0
          }), Ot(), await (0, Rt.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Gt(window.__tcfapi);
            let tt = 0;
            const pt = window.setInterval((() => {
              tt++;
              const ht = window.__tcfapi;
              ht ? (window.clearInterval(pt), Gt(ht)) : tt >= 150 && window.clearInterval(pt)
            }), 200)
          }(), new Kt
      }
      playRewarded(tt, pt) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const ht = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: ht
            })
          })), window.adStartSoPause(tt, {
            onFailCb: pt
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), pt()
      }
      playVideoAd(tt, pt) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (pt ? ` (alias: ${pt})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: pt
          })
        })), window.adStartSoPause(tt)) : (tt(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(tt) {
        return (0, et.e)(tt)
      }
      isVideoAdLayerShowing() {
        const tt = document.getElementById(et.k);
        return null !== tt && tt.childElementCount > 0 && "none" !== getComputedStyle(tt).display
      }
      clearUnseenVideoAd() {
        const tt = document.getElementById(et.k);
        if (null === tt) return;
        const pt = () => {
          null !== tt.firstChild && tt.replaceChildren(), "none" !== tt.style.display && (tt.style.display = "none")
        };
        pt(), this.stopKeepingCleared();
        const ht = new MutationObserver(pt);
        ht.observe(tt, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const Lt = setTimeout((() => {
          this.stopKeepingCleared()
        }), ft);
        this.stopKeepingCleared = () => {
          ht.disconnect(), clearTimeout(Lt), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(tt) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: pt,
          alias: ht
        } = tt;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: pt,
            alias: ht
          })
        })), console.log("AD: Requested aip banner", document.getElementById(tt.divId), ht ? `(alias: ${ht})` : "")
      }
      clearBanner(tt) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(tt.divId)
        })), console.log(`AD: Clearing aip banner ad ${tt.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(tt, pt) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(tt.divId, pt)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(tt, pt) {
            pt.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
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