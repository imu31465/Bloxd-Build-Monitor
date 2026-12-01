export const id = 169;
export const ids = [169];
export const modules = {
  8062: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      AdinPlaySdkAdaptor: () => Dx
    });
    var rx = Ox(1597),
      Kx = Ox(1342),
      hx = Ox(255),
      cx = Ox(4259),
      Jx = Ox(4265);

    function tx(xx) {
      let Hx = 0;
      xx("addEventListener", 2, ((xx, Ox) => {
        if (!Ox) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === xx.gdprApplies && (0, cx.noteNoGdprChoiceComing)();
        const rx = function(xx) {
          const Hx = "useractioncomplete" === xx.eventStatus || "tcloaded" === xx.eventStatus && !!xx.tcString;
          return xx.gdprApplies && Hx ? Jx.b.every((Hx => !0 === xx.purpose.consents[Hx])) : null
        }(xx);
        if (null === rx) return;
        const Kx = ++Hx;
        if (!rx) return void(0, cx.updateAnalyticsConsent)(!1);
        const hx = window.__tcfapi;
        hx ? hx("getNonIABVendorConsents", 2, ((xx, Ox) => {
          var rx;
          Kx === Hx && (0, cx.updateAnalyticsConsent)(Ox && !0 === (null === (rx = xx.nonIabVendorConsents) || void 0 === rx ? void 0 : rx[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const Sx = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class Dx extends rx.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Sx
      }
      static async setup() {
        return (0, hx.canonicaliseZonesWhenIdle)(Sx), (0, cx.setUpGtag)({
            tcfCmp: !0
          }), await (0, Kx.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void tx(window.__tcfapi);
            let xx = 0;
            const Hx = window.setInterval((() => {
              xx++;
              const Ox = window.__tcfapi;
              Ox ? (window.clearInterval(Hx), tx(Ox)) : xx >= 150 && window.clearInterval(Hx)
            }), 200)
          }(), new Dx
      }
      playRewarded(xx, Hx) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Ox = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Ox
            })
          })), window.adStartSoPause(xx, {
            onFailCb: Hx
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Hx()
      }
      playVideoAd(xx, Hx) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Hx ? ` (alias: ${Hx})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Hx
          })
        })), window.adStartSoPause(xx)) : (xx(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(xx) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Hx,
          alias: Ox
        } = xx;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Hx,
            alias: Ox
          })
        })), console.log("AD: Requested aip banner", document.getElementById(xx.divId), Ox ? `(alias: ${Ox})` : "")
      }
      clearBanner(xx) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(xx.divId)
        })), console.log(`AD: Clearing aip banner ad ${xx.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(xx, Hx) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(xx.divId, Hx)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(xx, Hx) {
            Hx.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);