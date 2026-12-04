export const id = 172;
export const ids = [172];
export const modules = {
  8447: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      AdinPlaySdkAdaptor: () => zs
    });
    var Ps = qs(1647),
      as = qs(1444),
      Ys = qs(904),
      bs = qs(4604),
      gs = qs(4606);

    function vs(ss) {
      let Ms = 0;
      ss("addEventListener", 2, ((ss, qs) => {
        if (!qs) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ss.gdprApplies && (0, bs.noteNoGdprChoiceComing)();
        const Ps = function(ss) {
          const Ms = "useractioncomplete" === ss.eventStatus || "tcloaded" === ss.eventStatus && !!ss.tcString;
          return ss.gdprApplies && Ms ? gs.d.every((Ms => !0 === ss.purpose.consents[Ms])) : null
        }(ss);
        if (null === Ps) return;
        const as = ++Ms;
        if (!Ps) return void(0, bs.updateAnalyticsConsent)(!1);
        const Ys = window.__tcfapi;
        Ys ? Ys("getNonIABVendorConsents", 2, ((ss, qs) => {
          var Ps;
          as === Ms && (0, bs.updateAnalyticsConsent)(qs && !0 === (null === (Ps = ss.nonIabVendorConsents) || void 0 === Ps ? void 0 : Ps[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const Fs = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class zs extends Ps.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Fs
      }
      static async setup() {
        return (0, Ys.canonicaliseZonesWhenIdle)(Fs), (0, bs.setUpGtag)({
            tcfCmp: !0
          }), await (0, as.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void vs(window.__tcfapi);
            let ss = 0;
            const Ms = window.setInterval((() => {
              ss++;
              const qs = window.__tcfapi;
              qs ? (window.clearInterval(Ms), vs(qs)) : ss >= 150 && window.clearInterval(Ms)
            }), 200)
          }(), new zs
      }
      playRewarded(ss, Ms) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const qs = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: qs
            })
          })), window.adStartSoPause(ss, {
            onFailCb: Ms
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Ms()
      }
      playVideoAd(ss, Ms) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Ms ? ` (alias: ${Ms})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Ms
          })
        })), window.adStartSoPause(ss)) : (ss(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ss) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Ms,
          alias: qs
        } = ss;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Ms,
            alias: qs
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ss.divId), qs ? `(alias: ${qs})` : "")
      }
      clearBanner(ss) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ss.divId)
        })), console.log(`AD: Clearing aip banner ad ${ss.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ss, Ms) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ss.divId, Ms)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ss, Ms) {
            Ms.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);