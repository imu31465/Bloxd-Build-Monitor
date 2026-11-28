export const id = 173;
export const ids = [173];
export const modules = {
  7816: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      AdinPlaySdkAdaptor: () => iJ
    });
    var eJ = cJ(1382),
      sJ = cJ(1191),
      nJ = cJ(236),
      WJ = cJ(4097),
      PJ = cJ(4105);

    function xJ(JJ) {
      let ZJ = 0;
      JJ("addEventListener", 2, ((JJ, cJ) => {
        if (!cJ) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === JJ.gdprApplies && (0, WJ.noteNoGdprChoiceComing)();
        const eJ = function(JJ) {
          const ZJ = "useractioncomplete" === JJ.eventStatus || "tcloaded" === JJ.eventStatus && !!JJ.tcString;
          return JJ.gdprApplies && ZJ ? PJ.c.every((ZJ => !0 === JJ.purpose.consents[ZJ])) : null
        }(JJ);
        if (null === eJ) return;
        const sJ = ++ZJ;
        if (!eJ) return void(0, WJ.updateAnalyticsConsent)(!1);
        const nJ = window.__tcfapi;
        nJ ? nJ("getNonIABVendorConsents", 2, ((JJ, cJ) => {
          var eJ;
          sJ === ZJ && (0, WJ.updateAnalyticsConsent)(cJ && !0 === (null === (eJ = JJ.nonIabVendorConsents) || void 0 === eJ ? void 0 : eJ[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const FJ = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class iJ extends eJ.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = FJ
      }
      static async setup() {
        return (0, nJ.canonicaliseZonesWhenIdle)(FJ), (0, WJ.setUpGtag)({
            tcfCmp: !0
          }), await (0, sJ.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void xJ(window.__tcfapi);
            let JJ = 0;
            const ZJ = window.setInterval((() => {
              JJ++;
              const cJ = window.__tcfapi;
              cJ ? (window.clearInterval(ZJ), xJ(cJ)) : JJ >= 150 && window.clearInterval(ZJ)
            }), 200)
          }(), new iJ
      }
      playRewarded(JJ, ZJ) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const cJ = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: cJ
            })
          })), window.adStartSoPause(JJ, {
            onFailCb: ZJ
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), ZJ()
      }
      playVideoAd(JJ, ZJ) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (ZJ ? ` (alias: ${ZJ})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: ZJ
          })
        })), window.adStartSoPause(JJ)) : (JJ(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(JJ) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: ZJ,
          alias: cJ
        } = JJ;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: ZJ,
            alias: cJ
          })
        })), console.log("AD: Requested aip banner", document.getElementById(JJ.divId), cJ ? `(alias: ${cJ})` : "")
      }
      clearBanner(JJ) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(JJ.divId)
        })), console.log(`AD: Clearing aip banner ad ${JJ.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(JJ, ZJ) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(JJ.divId, ZJ)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(JJ, ZJ) {
            ZJ.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);