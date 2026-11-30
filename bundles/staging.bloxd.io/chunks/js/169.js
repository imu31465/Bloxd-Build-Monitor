export const id = 169;
export const ids = [169];
export const modules = {
  7912: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      AdinPlaySdkAdaptor: () => Us
    });
    var Ts = fs(1459),
      ws = fs(1237),
      Ds = fs(223),
      Ks = fs(4183),
      ls = fs(4189);

    function Fs(ss) {
      let Qs = 0;
      ss("addEventListener", 2, ((ss, fs) => {
        if (!fs) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ss.gdprApplies && (0, Ks.noteNoGdprChoiceComing)();
        const Ts = function(ss) {
          const Qs = "useractioncomplete" === ss.eventStatus || "tcloaded" === ss.eventStatus && !!ss.tcString;
          return ss.gdprApplies && Qs ? ls.e.every((Qs => !0 === ss.purpose.consents[Qs])) : null
        }(ss);
        if (null === Ts) return;
        const ws = ++Qs;
        if (!Ts) return void(0, Ks.updateAnalyticsConsent)(!1);
        const Ds = window.__tcfapi;
        Ds ? Ds("getNonIABVendorConsents", 2, ((ss, fs) => {
          var Ts;
          ws === Qs && (0, Ks.updateAnalyticsConsent)(fs && !0 === (null === (Ts = ss.nonIabVendorConsents) || void 0 === Ts ? void 0 : Ts[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const vs = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class Us extends Ts.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = vs
      }
      static async setup() {
        return (0, Ds.canonicaliseZonesWhenIdle)(vs), (0, Ks.setUpGtag)({
            tcfCmp: !0
          }), await (0, ws.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Fs(window.__tcfapi);
            let ss = 0;
            const Qs = window.setInterval((() => {
              ss++;
              const fs = window.__tcfapi;
              fs ? (window.clearInterval(Qs), Fs(fs)) : ss >= 150 && window.clearInterval(Qs)
            }), 200)
          }(), new Us
      }
      playRewarded(ss, Qs) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const fs = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: fs
            })
          })), window.adStartSoPause(ss, {
            onFailCb: Qs
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Qs()
      }
      playVideoAd(ss, Qs) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Qs ? ` (alias: ${Qs})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Qs
          })
        })), window.adStartSoPause(ss)) : (ss(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ss) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Qs,
          alias: fs
        } = ss;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Qs,
            alias: fs
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ss.divId), fs ? `(alias: ${fs})` : "")
      }
      clearBanner(ss) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ss.divId)
        })), console.log(`AD: Clearing aip banner ad ${ss.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ss, Qs) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ss.divId, Qs)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ss, Qs) {
            Qs.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);