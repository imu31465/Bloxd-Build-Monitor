export const id = 172;
export const ids = [172];
export const modules = {
  8667: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      AdinPlaySdkAdaptor: () => ps
    });
    var ks = ts(1614),
      os = ts(1407),
      Es = ts(836),
      Ps = ts(4686),
      Os = ts(4692);

    function zs(ss) {
      let Cs = 0;
      ss("addEventListener", 2, ((ss, ts) => {
        if (!ts) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ss.gdprApplies && (0, Ps.noteNoGdprChoiceComing)();
        const ks = function(ss) {
          const Cs = "useractioncomplete" === ss.eventStatus || "tcloaded" === ss.eventStatus && !!ss.tcString;
          return ss.gdprApplies && Cs ? Os.c.every((Cs => !0 === ss.purpose.consents[Cs])) : null
        }(ss);
        if (null === ks) return;
        const os = ++Cs;
        if (!ks) return void(0, Ps.updateAnalyticsConsent)(!1);
        const Es = window.__tcfapi;
        Es ? Es("getNonIABVendorConsents", 2, ((ss, ts) => {
          var ks;
          os === Cs && (0, Ps.updateAnalyticsConsent)(ts && !0 === (null === (ks = ss.nonIabVendorConsents) || void 0 === ks ? void 0 : ks[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const hs = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class ps extends ks.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = hs
      }
      static async setup() {
        return (0, Es.canonicaliseZonesWhenIdle)(hs), (0, Ps.setUpGtag)({
            tcfCmp: !0
          }), await (0, os.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void zs(window.__tcfapi);
            let ss = 0;
            const Cs = window.setInterval((() => {
              ss++;
              const ts = window.__tcfapi;
              ts ? (window.clearInterval(Cs), zs(ts)) : ss >= 150 && window.clearInterval(Cs)
            }), 200)
          }(), new ps
      }
      playRewarded(ss, Cs) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const ts = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: ts
            })
          })), window.adStartSoPause(ss, {
            onFailCb: Cs
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Cs()
      }
      playVideoAd(ss, Cs) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Cs ? ` (alias: ${Cs})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Cs
          })
        })), window.adStartSoPause(ss)) : (ss(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ss) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Cs,
          alias: ts
        } = ss;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Cs,
            alias: ts
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ss.divId), ts ? `(alias: ${ts})` : "")
      }
      clearBanner(ss) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ss.divId)
        })), console.log(`AD: Clearing aip banner ad ${ss.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ss, Cs) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ss.divId, Cs)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ss, Cs) {
            Cs.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);