export const id = 172;
export const ids = [172];
export const modules = {
  8515: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      AdinPlaySdkAdaptor: () => lI
    });
    var WI = sI(1678),
      QI = sI(1448),
      TI = sI(279),
      eI = sI(4653),
      gI = sI(4655);

    function MI(II) {
      let RI = 0;
      II("addEventListener", 2, ((II, sI) => {
        if (!sI) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === II.gdprApplies && (0, eI.noteNoGdprChoiceComing)();
        const WI = function(II) {
          const RI = "useractioncomplete" === II.eventStatus || "tcloaded" === II.eventStatus && !!II.tcString;
          return II.gdprApplies && RI ? gI.e.every((RI => !0 === II.purpose.consents[RI])) : null
        }(II);
        if (null === WI) return;
        const QI = ++RI;
        if (!WI) return void(0, eI.updateAnalyticsConsent)(!1);
        const TI = window.__tcfapi;
        TI ? TI("getNonIABVendorConsents", 2, ((II, sI) => {
          var WI;
          QI === RI && (0, eI.updateAnalyticsConsent)(sI && !0 === (null === (WI = II.nonIabVendorConsents) || void 0 === WI ? void 0 : WI[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const OI = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class lI extends WI.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = OI
      }
      static async setup() {
        return (0, TI.canonicaliseZonesWhenIdle)(OI), (0, eI.setUpGtag)({
            tcfCmp: !0
          }), await (0, QI.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void MI(window.__tcfapi);
            let II = 0;
            const RI = window.setInterval((() => {
              II++;
              const sI = window.__tcfapi;
              sI ? (window.clearInterval(RI), MI(sI)) : II >= 150 && window.clearInterval(RI)
            }), 200)
          }(), new lI
      }
      playRewarded(II, RI) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const sI = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: sI
            })
          })), window.adStartSoPause(II, {
            onFailCb: RI
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), RI()
      }
      playVideoAd(II, RI) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (RI ? ` (alias: ${RI})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: RI
          })
        })), window.adStartSoPause(II)) : (II(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(II) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: RI,
          alias: sI
        } = II;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: RI,
            alias: sI
          })
        })), console.log("AD: Requested aip banner", document.getElementById(II.divId), sI ? `(alias: ${sI})` : "")
      }
      clearBanner(II) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(II.divId)
        })), console.log(`AD: Clearing aip banner ad ${II.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(II, RI) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(II.divId, RI)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(II, RI) {
            RI.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);