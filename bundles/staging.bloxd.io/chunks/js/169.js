export const id = 169;
export const ids = [169];
export const modules = {
  7991: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      AdinPlaySdkAdaptor: () => bC
    });
    var oC = lC(1532),
      aC = lC(1290),
      PC = lC(264),
      AC = lC(4178),
      KC = lC(4183);

    function LC(CC) {
      let DC = 0;
      CC("addEventListener", 2, ((CC, lC) => {
        if (!lC) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === CC.gdprApplies && (0, AC.noteNoGdprChoiceComing)();
        const oC = function(CC) {
          const DC = "useractioncomplete" === CC.eventStatus || "tcloaded" === CC.eventStatus && !!CC.tcString;
          return CC.gdprApplies && DC ? KC.b.every((DC => !0 === CC.purpose.consents[DC])) : null
        }(CC);
        if (null === oC) return;
        const aC = ++DC;
        if (!oC) return void(0, AC.updateAnalyticsConsent)(!1);
        const PC = window.__tcfapi;
        PC ? PC("getNonIABVendorConsents", 2, ((CC, lC) => {
          var oC;
          aC === DC && (0, AC.updateAnalyticsConsent)(lC && !0 === (null === (oC = CC.nonIabVendorConsents) || void 0 === oC ? void 0 : oC[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const vC = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class bC extends oC.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = vC
      }
      static async setup() {
        return (0, PC.canonicaliseZonesWhenIdle)(vC), (0, AC.setUpGtag)({
            tcfCmp: !0
          }), await (0, aC.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void LC(window.__tcfapi);
            let CC = 0;
            const DC = window.setInterval((() => {
              CC++;
              const lC = window.__tcfapi;
              lC ? (window.clearInterval(DC), LC(lC)) : CC >= 150 && window.clearInterval(DC)
            }), 200)
          }(), new bC
      }
      playRewarded(CC, DC) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const lC = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: lC
            })
          })), window.adStartSoPause(CC, {
            onFailCb: DC
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), DC()
      }
      playVideoAd(CC, DC) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (DC ? ` (alias: ${DC})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: DC
          })
        })), window.adStartSoPause(CC)) : (CC(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(CC) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: DC,
          alias: lC
        } = CC;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: DC,
            alias: lC
          })
        })), console.log("AD: Requested aip banner", document.getElementById(CC.divId), lC ? `(alias: ${lC})` : "")
      }
      clearBanner(CC) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(CC.divId)
        })), console.log(`AD: Clearing aip banner ad ${CC.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(CC, DC) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(CC.divId, DC)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(CC, DC) {
            DC.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);