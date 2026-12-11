export const id = 106;
export const ids = [106];
export const modules = {
  9189: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      AdinPlaySdkAdaptor: () => Yx
    });
    var Kx = Hx(1639),
      rx = Hx(1369),
      vx = Hx(875),
      Bx = Hx(5417),
      ox = Hx(5419);

    function fx(xx) {
      let Ex = 0;
      xx("addEventListener", 2, ((xx, Hx) => {
        if (!Hx) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === xx.gdprApplies && (0, Bx.noteNoGdprChoiceComing)();
        const Kx = function(xx) {
          const Ex = "useractioncomplete" === xx.eventStatus || "tcloaded" === xx.eventStatus && !!xx.tcString;
          return xx.gdprApplies && Ex ? ox.b.every((Ex => !0 === xx.purpose.consents[Ex])) : null
        }(xx);
        if (null === Kx) return;
        const rx = ++Ex;
        if (!Kx) return void(0, Bx.updateAnalyticsConsent)(!1);
        const vx = window.__tcfapi;
        vx ? vx("getNonIABVendorConsents", 2, ((xx, Hx) => {
          var Kx;
          rx === Ex && (0, Bx.updateAnalyticsConsent)(Hx && !0 === (null === (Kx = xx.nonIabVendorConsents) || void 0 === Kx ? void 0 : Kx[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var cx = Hx(7026),
      Tx = Hx(7032),
      px = Hx(2162);
    const hx = "data-preroll-unseen";

    function Px() {
      const xx = document.getElementById(cx.k);
      if (null === xx) return () => {};
      let Ex = !1,
        Hx = null;
      const Kx = () => {
          if (Ex) return;
          ! function(xx) {
            const Ex = xx.ownerDocument.defaultView;
            if (null === Ex) return;
            const Hx = (xx, Kx) => {
              const rx = Kx * (0, Tx.f)(xx, Ex),
                vx = rx < Tx.i;
              vx !== xx.hasAttribute(hx) && (vx ? xx.setAttribute(hx, "") : xx.removeAttribute(hx));
              for (const Ex of xx.children) Hx(Ex, rx)
            };
            Hx(xx, 1)
          }(xx);
          const rx = null !== xx.firstElementChild && function() {
            if ((0, px.f)()) return !0;
            const xx = (0, px.e)();
            return null !== xx && performance.now() - xx.endedAt < 5e3
          }();
          rx && null === Hx ? Hx = setInterval(Kx, 250) : rx || null === Hx || (clearInterval(Hx), Hx = null)
        },
        rx = new MutationObserver(Kx);
      return rx.observe(xx, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, px.k)(Kx), Kx(), () => {
        Ex = !0, rx.disconnect(), null !== Hx && clearInterval(Hx)
      }
    }
    const Zx = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      jx = cx.s;
    class Yx extends Kx.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Zx, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, vx.canonicaliseZonesWhenIdle)(Zx), (0, Bx.setUpGtag)({
            tcfCmp: !0
          }), Px(), await (0, rx.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void fx(window.__tcfapi);
            let xx = 0;
            const Ex = window.setInterval((() => {
              xx++;
              const Hx = window.__tcfapi;
              Hx ? (window.clearInterval(Ex), fx(Hx)) : xx >= 150 && window.clearInterval(Ex)
            }), 200)
          }(), new Yx
      }
      playRewarded(xx, Ex) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Hx = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Hx
            })
          })), window.adStartSoPause(xx, {
            onFailCb: Ex
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Ex()
      }
      playVideoAd(xx, Ex) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Ex ? ` (alias: ${Ex})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Ex
          })
        })), window.adStartSoPause(xx)) : (xx(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(xx) {
        return (0, cx.c)(xx)
      }
      isVideoAdLayerShowing() {
        const xx = document.getElementById(cx.k);
        return null !== xx && xx.childElementCount > 0 && "none" !== getComputedStyle(xx).display
      }
      clearUnseenVideoAd() {
        const xx = document.getElementById(cx.k);
        if (null === xx) return;
        const Ex = () => {
          null !== xx.firstChild && xx.replaceChildren(), "none" !== xx.style.display && (xx.style.display = "none")
        };
        Ex(), this.stopKeepingCleared();
        const Hx = new MutationObserver(Ex);
        Hx.observe(xx, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const Kx = setTimeout((() => {
          this.stopKeepingCleared()
        }), jx);
        this.stopKeepingCleared = () => {
          Hx.disconnect(), clearTimeout(Kx), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(xx) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Ex,
          alias: Hx
        } = xx;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Ex,
            alias: Hx
          })
        })), console.log("AD: Requested aip banner", document.getElementById(xx.divId), Hx ? `(alias: ${Hx})` : "")
      }
      clearBanner(xx) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(xx.divId)
        })), console.log(`AD: Clearing aip banner ad ${xx.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(xx, Ex) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(xx.divId, Ex)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(xx, Ex) {
            Ex.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7026: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Gx,
      g: () => px,
      k: () => rx,
      o: () => hx,
      s: () => Yx
    });
    var Kx = Hx(7032);
    const rx = "preroll",
      vx = "PrerollWaiting",
      Bx = 1e4,
      ox = /click the play icon/i,
      fx = 200;
    let cx = 0,
      Tx = null;

    function px() {
      return {
        waiting: cx > 0,
        newest: Tx
      }
    }

    function hx() {
      const xx = document.getElementById(rx);
      return null === xx ? null : Px(xx).filter(Zx).map((xx => ({
        width: xx.clientWidth,
        height: xx.clientHeight,
        state: xx.ended ? "ended" : jx(xx) ? "playing" : "paused",
        playedS: xx.currentTime
      })))
    }

    function Px(xx) {
      const Ex = [...xx.querySelectorAll("video")];
      for (const Hx of xx.querySelectorAll("iframe")) {
        let xx = null;
        try {
          xx = Hx.contentDocument
        } catch {}
        null !== xx && Ex.push(...Px(xx))
      }
      return Ex
    }

    function Zx(xx) {
      return xx.clientWidth > 1 && xx.clientHeight > 1
    }

    function jx(xx) {
      return !xx.paused && xx.currentTime > 0
    }
    const Yx = 6e4,
      Sx = 1e3,
      dx = 5e3;

    function Gx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yx;
      const px = document.getElementById(rx);
      if (null === px) return xx(!0), () => {};
      const hx = {
        opened: null,
        shown: null
      };
      Tx = hx;
      let Gx = !1;
      const ux = xx => {
        Gx || (Gx = !0, hx.opened = {
          why: xx,
          at: performance.now()
        }, clearTimeout(kx), cx--, 0 === cx && px.classList.remove(vx))
      };
      let ax = !1;
      const Rx = Ex => {
          if (ax) return;
          ax = !0, clearInterval(qx), clearTimeout(Mx), Xx.disconnect(), bx.clear();
          for (const xx of Ix) xx.removeEventListener("resize", Vx);
          window.removeEventListener("orientationchange", Vx), wx.abort();
          const Hx = Gx;
          ux(Ex), "ended" !== Ex && (Hx && (hx.shown = {
            why: Ex,
            at: performance.now()
          }), xx(!0))
        },
        tx = new WeakSet,
        Ax = new WeakSet,
        bx = new Set,
        Qx = xx => {
          Xx.observe(xx, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        nx = new WeakSet,
        wx = new AbortController,
        Dx = xx => {
          if (ax) return;
          nx.has(xx) || (nx.add(xx), xx.addEventListener("load", (() => {
            Dx(xx)
          }), {
            signal: wx.signal
          }));
          let Ex = null;
          try {
            Ex = xx.contentDocument
          } catch {}
          if (null !== Ex && !bx.has(Ex)) {
            bx.add(Ex), Qx(Ex);
            for (const xx of Ex.querySelectorAll("iframe")) Dx(xx)
          }
        },
        Fx = xx => {
          let Ex = !1;
          for (const rx of xx) {
            var Hx;
            "characterData" === rx.type && ox.test(null !== (Hx = rx.target.textContent) && void 0 !== Hx ? Hx : "") && (Ex = !0), "attributes" === rx.type && (null === rx.oldValue || rx.target.hasAttribute("autoplay") || tx.add(rx.target));
            for (const xx of rx.addedNodes) {
              var Kx;
              if (ox.test(null !== (Kx = xx.textContent) && void 0 !== Kx ? Kx : "") && (Ex = !0), "IFRAME" === xx.nodeName) Dx(xx);
              else if (xx.nodeType === Node.ELEMENT_NODE)
                for (const Ex of xx.querySelectorAll("iframe")) Dx(Ex)
            }
          }
          Ex && Rx("clickToPlay")
        },
        Xx = new MutationObserver(Fx);
      Qx(px);
      for (const Kx of px.querySelectorAll("iframe")) Dx(Kx);
      cx++, px.classList.add(vx);
      const qx = setInterval((() => {
        if (Fx(Xx.takeRecords()), !ax) {
          for (const xx of px.querySelectorAll("iframe")) Dx(xx);
          if ((0, Kx.b)(px)) Rx("frame");
          else
            for (const xx of Px(px))
              if (xx.autoplay ? Ax.add(xx) : Ax.has(xx) && tx.add(xx), Zx(xx) && (jx(xx) || tx.has(xx) && !xx.autoplay)) return void Rx("video")
        }
      }), fx);
      let gx = -1 / 0;
      const Vx = () => {
          gx = Date.now()
        },
        Ix = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Kx of Ix) Kx.addEventListener("resize", Vx);
      window.addEventListener("orientationchange", Vx);
      const lx = Date.now(),
        yx = lx + Ex + dx,
        Ux = () => {
          const Ex = gx + Sx - Date.now();
          Ex > 0 && Date.now() < yx ? kx = setTimeout(Ux, Math.min(Ex, yx - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-lx)/1e3}s, letting it take clicks`), ux("bound"), xx(!1))
        };
      let kx = setTimeout(Ux, Ex);
      const Mx = setTimeout((() => {
        Rx("ended")
      }), Math.max(Ex, Hx));
      return () => {
        Rx("ended")
      }
    }
  },
  7032: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      f: () => vx,
      i: () => Kx
    });
    const Kx = .05,
      rx = .25;

    function vx(xx, Ex) {
      const Hx = Number.parseFloat(Ex.getComputedStyle(xx).opacity);
      return Number.isNaN(Hx) ? 1 : Hx
    }

    function Bx(xx, Ex, Hx) {
      let Kx = 1,
        rx = xx;
      for (; null !== rx;) Kx *= vx(rx, Hx), rx = rx === Ex ? null : rx.parentElement;
      return Kx
    }

    function ox(xx) {
      const Ex = xx.ownerDocument.defaultView;
      if (null === Ex) return !1;
      const Hx = Ex.innerWidth * Ex.innerHeight * rx;
      for (const rx of xx.querySelectorAll("iframe")) {
        var vx;
        if (!(rx.clientWidth * rx.clientHeight < Hx || !1 === (null === (vx = rx.checkVisibility) || void 0 === vx ? void 0 : vx.call(rx, {
            visibilityProperty: !0
          }))) && Bx(rx, xx, Ex) >= Kx) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);