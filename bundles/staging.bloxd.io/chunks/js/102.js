export const id = 102;
export const ids = [102];
export const modules = {
  8810: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      AdinPlaySdkAdaptor: () => sx
    });
    var Zx = gx(1622),
      Px = gx(1412),
      Ux = gx(917),
      bx = gx(5011),
      Fx = gx(5014);

    function fx(xx) {
      let px = 0;
      xx("addEventListener", 2, ((xx, gx) => {
        if (!gx) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === xx.gdprApplies && (0, bx.noteNoGdprChoiceComing)();
        const Zx = function(xx) {
          const px = "useractioncomplete" === xx.eventStatus || "tcloaded" === xx.eventStatus && !!xx.tcString;
          return xx.gdprApplies && px ? Fx.c.every((px => !0 === xx.purpose.consents[px])) : null
        }(xx);
        if (null === Zx) return;
        const Px = ++px;
        if (!Zx) return void(0, bx.updateAnalyticsConsent)(!1);
        const Ux = window.__tcfapi;
        Ux ? Ux("getNonIABVendorConsents", 2, ((xx, gx) => {
          var Zx;
          Px === px && (0, bx.updateAnalyticsConsent)(gx && !0 === (null === (Zx = xx.nonIabVendorConsents) || void 0 === Zx ? void 0 : Zx[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var zx = gx(6699);
    const kx = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class sx extends Zx.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = kx
      }
      static async setup() {
        return (0, Ux.canonicaliseZonesWhenIdle)(kx), (0, bx.setUpGtag)({
            tcfCmp: !0
          }), await (0, Px.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void fx(window.__tcfapi);
            let xx = 0;
            const px = window.setInterval((() => {
              xx++;
              const gx = window.__tcfapi;
              gx ? (window.clearInterval(px), fx(gx)) : xx >= 150 && window.clearInterval(px)
            }), 200)
          }(), new sx
      }
      playRewarded(xx, px) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const gx = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: gx
            })
          })), window.adStartSoPause(xx, {
            onFailCb: px
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), px()
      }
      playVideoAd(xx, px) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (px ? ` (alias: ${px})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: px
          })
        })), window.adStartSoPause(xx)) : (xx(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(xx) {
        return (0, zx.e)(xx)
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(xx) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: px,
          alias: gx
        } = xx;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: px,
            alias: gx
          })
        })), console.log("AD: Requested aip banner", document.getElementById(xx.divId), gx ? `(alias: ${gx})` : "")
      }
      clearBanner(xx) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(xx.divId)
        })), console.log(`AD: Clearing aip banner ad ${xx.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(xx, px) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(xx.divId, px)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(xx, px) {
            px.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  6699: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax,
      i: () => Zx
    });
    const Zx = "preroll",
      Px = "PrerollWaiting",
      Ux = 1e4,
      bx = /click the play icon/i,
      Fx = 200;
    let fx = 0;

    function zx(xx) {
      const px = [...xx.querySelectorAll("video")];
      for (const gx of xx.querySelectorAll("iframe")) {
        let xx = null;
        try {
          xx = gx.contentDocument
        } catch {}
        null !== xx && px.push(...zx(xx))
      }
      return px
    }

    function kx(xx) {
      return xx.clientWidth > 1 && xx.clientHeight > 1
    }

    function sx(xx) {
      return !xx.paused && xx.currentTime > 0
    }

    function ax(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ux;
      const gx = document.getElementById(Zx);
      if (null === gx) return xx(), () => {};
      let ax = !1;
      const wx = px => {
          ax || (ax = !0, clearInterval(nx), clearTimeout(ox), hx.disconnect(), Ix.clear(), dx.abort(), fx--, 0 === fx && gx.classList.remove(Px), px && xx())
        },
        Nx = new WeakSet,
        lx = new WeakSet,
        Ix = new Set,
        cx = xx => {
          hx.observe(xx, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        vx = new WeakSet,
        dx = new AbortController,
        Yx = xx => {
          if (ax) return;
          vx.has(xx) || (vx.add(xx), xx.addEventListener("load", (() => {
            Yx(xx)
          }), {
            signal: dx.signal
          }));
          let px = null;
          try {
            px = xx.contentDocument
          } catch {}
          if (null !== px && !Ix.has(px)) {
            Ix.add(px), cx(px);
            for (const xx of px.querySelectorAll("iframe")) Yx(xx)
          }
        },
        qx = xx => {
          let px = !1;
          for (const Px of xx) {
            var gx;
            "characterData" === Px.type && bx.test(null !== (gx = Px.target.textContent) && void 0 !== gx ? gx : "") && (px = !0), "attributes" === Px.type && (null === Px.oldValue || Px.target.hasAttribute("autoplay") || Nx.add(Px.target));
            for (const xx of Px.addedNodes) {
              var Zx;
              if (bx.test(null !== (Zx = xx.textContent) && void 0 !== Zx ? Zx : "") && (px = !0), "IFRAME" === xx.nodeName) Yx(xx);
              else if (xx.nodeType === Node.ELEMENT_NODE)
                for (const px of xx.querySelectorAll("iframe")) Yx(px)
            }
          }
          px && wx(!0)
        },
        hx = new MutationObserver(qx);
      cx(gx);
      for (const Zx of gx.querySelectorAll("iframe")) Yx(Zx);
      fx++, gx.classList.add(Px);
      const nx = setInterval((() => {
          if (qx(hx.takeRecords()), !ax) {
            for (const xx of gx.querySelectorAll("iframe")) Yx(xx);
            for (const xx of zx(gx))
              if (xx.autoplay ? lx.add(xx) : lx.has(xx) && Nx.add(xx), kx(xx) && (sx(xx) || Nx.has(xx) && !xx.autoplay)) return void wx(!0)
          }
        }), Fx),
        ox = setTimeout((() => {
          console.warn(`AD: no ad video played in #preroll within ${px/1e3}s, letting it take clicks`), wx(!0)
        }), px);
      return () => {
        wx(!1)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);