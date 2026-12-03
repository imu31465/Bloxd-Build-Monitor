export const id = 172;
export const ids = [172];
export const modules = {
  8399: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      AdinPlaySdkAdaptor: () => AU
    });
    var tU = FU(1643),
      aU = FU(1398),
      gU = FU(259),
      pU = FU(4753),
      nU = FU(4761);

    function NU(UU) {
      let uU = 0;
      UU("addEventListener", 2, ((UU, FU) => {
        if (!FU) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === UU.gdprApplies && (0, pU.noteNoGdprChoiceComing)();
        const tU = function(UU) {
          const uU = "useractioncomplete" === UU.eventStatus || "tcloaded" === UU.eventStatus && !!UU.tcString;
          return UU.gdprApplies && uU ? nU.d.every((uU => !0 === UU.purpose.consents[uU])) : null
        }(UU);
        if (null === tU) return;
        const aU = ++uU;
        if (!tU) return void(0, pU.updateAnalyticsConsent)(!1);
        const gU = window.__tcfapi;
        gU ? gU("getNonIABVendorConsents", 2, ((UU, FU) => {
          var tU;
          aU === uU && (0, pU.updateAnalyticsConsent)(FU && !0 === (null === (tU = UU.nonIabVendorConsents) || void 0 === tU ? void 0 : tU[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const dU = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class AU extends tU.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = dU
      }
      static async setup() {
        return (0, gU.canonicaliseZonesWhenIdle)(dU), (0, pU.setUpGtag)({
            tcfCmp: !0
          }), await (0, aU.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void NU(window.__tcfapi);
            let UU = 0;
            const uU = window.setInterval((() => {
              UU++;
              const FU = window.__tcfapi;
              FU ? (window.clearInterval(uU), NU(FU)) : UU >= 150 && window.clearInterval(uU)
            }), 200)
          }(), new AU
      }
      playRewarded(UU, uU) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const FU = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: FU
            })
          })), window.adStartSoPause(UU, {
            onFailCb: uU
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), uU()
      }
      playVideoAd(UU, uU) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (uU ? ` (alias: ${uU})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: uU
          })
        })), window.adStartSoPause(UU)) : (UU(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(UU) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: uU,
          alias: FU
        } = UU;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: uU,
            alias: FU
          })
        })), console.log("AD: Requested aip banner", document.getElementById(UU.divId), FU ? `(alias: ${FU})` : "")
      }
      clearBanner(UU) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(UU.divId)
        })), console.log(`AD: Clearing aip banner ad ${UU.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(UU, uU) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(UU.divId, uU)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(UU, uU) {
            uU.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);