export const id = 173;
export const ids = [173];
export const modules = {
  7729: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      AdinPlaySdkAdaptor: () => cX
    });
    var fX = CX(1451),
      aX = CX(1262),
      nX = CX(246),
      AX = CX(4035),
      oX = CX(4040);

    function iX(XX) {
      let RX = 0;
      XX("addEventListener", 2, ((XX, CX) => {
        if (!CX) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === XX.gdprApplies && (0, AX.noteNoGdprChoiceComing)();
        const fX = function(XX) {
          const RX = "useractioncomplete" === XX.eventStatus || "tcloaded" === XX.eventStatus && !!XX.tcString;
          return XX.gdprApplies && RX ? oX.c.every((RX => !0 === XX.purpose.consents[RX])) : null
        }(XX);
        if (null === fX) return;
        const aX = ++RX;
        if (!fX) return void(0, AX.updateAnalyticsConsent)(!1);
        const nX = window.__tcfapi;
        nX ? nX("getNonIABVendorConsents", 2, ((XX, CX) => {
          var fX;
          aX === RX && (0, AX.updateAnalyticsConsent)(CX && !0 === (null === (fX = XX.nonIabVendorConsents) || void 0 === fX ? void 0 : fX[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const LX = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class cX extends fX.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = LX
      }
      static async setup() {
        return (0, nX.canonicaliseZonesWhenIdle)(LX), (0, AX.setUpGtag)({
            tcfCmp: !0
          }), await (0, aX.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void iX(window.__tcfapi);
            let XX = 0;
            const RX = window.setInterval((() => {
              XX++;
              const CX = window.__tcfapi;
              CX ? (window.clearInterval(RX), iX(CX)) : XX >= 150 && window.clearInterval(RX)
            }), 200)
          }(), new cX
      }
      playRewarded(XX, RX) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const CX = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: CX
            })
          })), window.adStartSoPause(XX, {
            onFailCb: RX
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), RX()
      }
      playVideoAd(XX, RX) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (RX ? ` (alias: ${RX})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: RX
          })
        })), window.adStartSoPause(XX)) : (XX(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(XX) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: RX,
          alias: CX
        } = XX;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: RX,
            alias: CX
          })
        })), console.log("AD: Requested aip banner", document.getElementById(XX.divId), CX ? `(alias: ${CX})` : "")
      }
      clearBanner(XX) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(XX.divId)
        })), console.log(`AD: Clearing aip banner ad ${XX.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(XX, RX) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(XX.divId, RX)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(XX, RX) {
            RX.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);