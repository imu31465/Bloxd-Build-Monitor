export const id = 172;
export const ids = [172];
export const modules = {
  8513: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      AdinPlaySdkAdaptor: () => qs
    });
    var fs = xs(1613),
      Bs = xs(1403),
      Gs = xs(861),
      Ys = xs(4644),
      Xs = xs(4649);

    function rs(ss) {
      let ds = 0;
      ss("addEventListener", 2, ((ss, xs) => {
        if (!xs) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ss.gdprApplies && (0, Ys.noteNoGdprChoiceComing)();
        const fs = function(ss) {
          const ds = "useractioncomplete" === ss.eventStatus || "tcloaded" === ss.eventStatus && !!ss.tcString;
          return ss.gdprApplies && ds ? Xs.e.every((ds => !0 === ss.purpose.consents[ds])) : null
        }(ss);
        if (null === fs) return;
        const Bs = ++ds;
        if (!fs) return void(0, Ys.updateAnalyticsConsent)(!1);
        const Gs = window.__tcfapi;
        Gs ? Gs("getNonIABVendorConsents", 2, ((ss, xs) => {
          var fs;
          Bs === ds && (0, Ys.updateAnalyticsConsent)(xs && !0 === (null === (fs = ss.nonIabVendorConsents) || void 0 === fs ? void 0 : fs[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const Es = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class qs extends fs.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Es
      }
      static async setup() {
        return (0, Gs.canonicaliseZonesWhenIdle)(Es), (0, Ys.setUpGtag)({
            tcfCmp: !0
          }), await (0, Bs.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void rs(window.__tcfapi);
            let ss = 0;
            const ds = window.setInterval((() => {
              ss++;
              const xs = window.__tcfapi;
              xs ? (window.clearInterval(ds), rs(xs)) : ss >= 150 && window.clearInterval(ds)
            }), 200)
          }(), new qs
      }
      playRewarded(ss, ds) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const xs = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: xs
            })
          })), window.adStartSoPause(ss, {
            onFailCb: ds
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), ds()
      }
      playVideoAd(ss, ds) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (ds ? ` (alias: ${ds})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: ds
          })
        })), window.adStartSoPause(ss)) : (ss(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ss) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: ds,
          alias: xs
        } = ss;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: ds,
            alias: xs
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ss.divId), xs ? `(alias: ${xs})` : "")
      }
      clearBanner(ss) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ss.divId)
        })), console.log(`AD: Clearing aip banner ad ${ss.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ss, ds) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ss.divId, ds)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ss, ds) {
            ds.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);