export const id = 173;
export const ids = [173];
export const modules = {
  8079: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      AdinPlaySdkAdaptor: () => CF
    });
    var HF = pF(1516),
      oF = pF(1291),
      vF = pF(215),
      WF = pF(4240),
      tF = pF(4243);

    function KF(FF) {
      let jF = 0;
      FF("addEventListener", 2, ((FF, pF) => {
        if (!pF) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === FF.gdprApplies && (0, WF.noteNoGdprChoiceComing)();
        const HF = function(FF) {
          const jF = "useractioncomplete" === FF.eventStatus || "tcloaded" === FF.eventStatus && !!FF.tcString;
          return FF.gdprApplies && jF ? tF.b.every((jF => !0 === FF.purpose.consents[jF])) : null
        }(FF);
        if (null === HF) return;
        const oF = ++jF;
        if (!HF) return void(0, WF.updateAnalyticsConsent)(!1);
        const vF = window.__tcfapi;
        vF ? vF("getNonIABVendorConsents", 2, ((FF, pF) => {
          var HF;
          oF === jF && (0, WF.updateAnalyticsConsent)(pF && !0 === (null === (HF = FF.nonIabVendorConsents) || void 0 === HF ? void 0 : HF[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const zF = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class CF extends HF.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = zF
      }
      static async setup() {
        return (0, vF.canonicaliseZonesWhenIdle)(zF), (0, WF.setUpGtag)({
            tcfCmp: !0
          }), await (0, oF.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void KF(window.__tcfapi);
            let FF = 0;
            const jF = window.setInterval((() => {
              FF++;
              const pF = window.__tcfapi;
              pF ? (window.clearInterval(jF), KF(pF)) : FF >= 150 && window.clearInterval(jF)
            }), 200)
          }(), new CF
      }
      playRewarded(FF, jF) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const pF = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: pF
            })
          })), window.adStartSoPause(FF, {
            onFailCb: jF
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), jF()
      }
      playVideoAd(FF, jF) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (jF ? ` (alias: ${jF})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: jF
          })
        })), window.adStartSoPause(FF)) : (FF(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(FF) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: jF,
          alias: pF
        } = FF;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: jF,
            alias: pF
          })
        })), console.log("AD: Requested aip banner", document.getElementById(FF.divId), pF ? `(alias: ${pF})` : "")
      }
      clearBanner(FF) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(FF.divId)
        })), console.log(`AD: Clearing aip banner ad ${FF.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(FF, jF) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(FF.divId, jF)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(FF, jF) {
            jF.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);