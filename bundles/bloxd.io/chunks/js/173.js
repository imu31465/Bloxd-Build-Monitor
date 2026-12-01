export const id = 173;
export const ids = [173];
export const modules = {
  7932: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      AdinPlaySdkAdaptor: () => Ue
    });
    var Be = Pe(1548),
      fe = Pe(1333),
      Ee = Pe(243),
      Ne = Pe(4178),
      Qe = Pe(4186);

    function Fe(ee) {
      let Me = 0;
      ee("addEventListener", 2, ((ee, Pe) => {
        if (!Pe) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ee.gdprApplies && (0, Ne.noteNoGdprChoiceComing)();
        const Be = function(ee) {
          const Me = "useractioncomplete" === ee.eventStatus || "tcloaded" === ee.eventStatus && !!ee.tcString;
          return ee.gdprApplies && Me ? Qe.d.every((Me => !0 === ee.purpose.consents[Me])) : null
        }(ee);
        if (null === Be) return;
        const fe = ++Me;
        if (!Be) return void(0, Ne.updateAnalyticsConsent)(!1);
        const Ee = window.__tcfapi;
        Ee ? Ee("getNonIABVendorConsents", 2, ((ee, Pe) => {
          var Be;
          fe === Me && (0, Ne.updateAnalyticsConsent)(Pe && !0 === (null === (Be = ee.nonIabVendorConsents) || void 0 === Be ? void 0 : Be[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const ge = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class Ue extends Be.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ge
      }
      static async setup() {
        return (0, Ee.canonicaliseZonesWhenIdle)(ge), (0, Ne.setUpGtag)({
            tcfCmp: !0
          }), await (0, fe.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Fe(window.__tcfapi);
            let ee = 0;
            const Me = window.setInterval((() => {
              ee++;
              const Pe = window.__tcfapi;
              Pe ? (window.clearInterval(Me), Fe(Pe)) : ee >= 150 && window.clearInterval(Me)
            }), 200)
          }(), new Ue
      }
      playRewarded(ee, Me) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Pe = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Pe
            })
          })), window.adStartSoPause(ee, {
            onFailCb: Me
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Me()
      }
      playVideoAd(ee, Me) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Me ? ` (alias: ${Me})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Me
          })
        })), window.adStartSoPause(ee)) : (ee(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ee) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Me,
          alias: Pe
        } = ee;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Me,
            alias: Pe
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ee.divId), Pe ? `(alias: ${Pe})` : "")
      }
      clearBanner(ee) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ee.divId)
        })), console.log(`AD: Clearing aip banner ad ${ee.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ee, Me) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ee.divId, Me)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ee, Me) {
            Me.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);