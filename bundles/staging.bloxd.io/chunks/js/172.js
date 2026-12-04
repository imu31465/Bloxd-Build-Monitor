export const id = 172;
export const ids = [172];
export const modules = {
  8541: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      AdinPlaySdkAdaptor: () => rF
    });
    var KF = IF(1579),
      sF = IF(1373),
      AF = IF(887),
      uF = IF(4580),
      iF = IF(4583);

    function bF(FF) {
      let cF = 0;
      FF("addEventListener", 2, ((FF, IF) => {
        if (!IF) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === FF.gdprApplies && (0, uF.noteNoGdprChoiceComing)();
        const KF = function(FF) {
          const cF = "useractioncomplete" === FF.eventStatus || "tcloaded" === FF.eventStatus && !!FF.tcString;
          return FF.gdprApplies && cF ? iF.b.every((cF => !0 === FF.purpose.consents[cF])) : null
        }(FF);
        if (null === KF) return;
        const sF = ++cF;
        if (!KF) return void(0, uF.updateAnalyticsConsent)(!1);
        const AF = window.__tcfapi;
        AF ? AF("getNonIABVendorConsents", 2, ((FF, IF) => {
          var KF;
          sF === cF && (0, uF.updateAnalyticsConsent)(IF && !0 === (null === (KF = FF.nonIabVendorConsents) || void 0 === KF ? void 0 : KF[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const oF = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class rF extends KF.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = oF
      }
      static async setup() {
        return (0, AF.canonicaliseZonesWhenIdle)(oF), (0, uF.setUpGtag)({
            tcfCmp: !0
          }), await (0, sF.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void bF(window.__tcfapi);
            let FF = 0;
            const cF = window.setInterval((() => {
              FF++;
              const IF = window.__tcfapi;
              IF ? (window.clearInterval(cF), bF(IF)) : FF >= 150 && window.clearInterval(cF)
            }), 200)
          }(), new rF
      }
      playRewarded(FF, cF) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const IF = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: IF
            })
          })), window.adStartSoPause(FF, {
            onFailCb: cF
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), cF()
      }
      playVideoAd(FF, cF) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (cF ? ` (alias: ${cF})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: cF
          })
        })), window.adStartSoPause(FF)) : (FF(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(FF) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: cF,
          alias: IF
        } = FF;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: cF,
            alias: IF
          })
        })), console.log("AD: Requested aip banner", document.getElementById(FF.divId), IF ? `(alias: ${IF})` : "")
      }
      clearBanner(FF) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(FF.divId)
        })), console.log(`AD: Clearing aip banner ad ${FF.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(FF, cF) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(FF.divId, cF)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(FF, cF) {
            cF.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);