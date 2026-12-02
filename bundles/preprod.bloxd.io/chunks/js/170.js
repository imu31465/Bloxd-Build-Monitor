export const id = 170;
export const ids = [170];
export const modules = {
  8227: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      AdinPlaySdkAdaptor: () => ZV
    });
    var tV = PV(1553),
      pV = PV(1319),
      fV = PV(254),
      IV = PV(4548),
      SV = PV(4553);

    function gV(VV) {
      let XV = 0;
      VV("addEventListener", 2, ((VV, PV) => {
        if (!PV) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === VV.gdprApplies && (0, IV.noteNoGdprChoiceComing)();
        const tV = function(VV) {
          const XV = "useractioncomplete" === VV.eventStatus || "tcloaded" === VV.eventStatus && !!VV.tcString;
          return VV.gdprApplies && XV ? SV.c.every((XV => !0 === VV.purpose.consents[XV])) : null
        }(VV);
        if (null === tV) return;
        const pV = ++XV;
        if (!tV) return void(0, IV.updateAnalyticsConsent)(!1);
        const fV = window.__tcfapi;
        fV ? fV("getNonIABVendorConsents", 2, ((VV, PV) => {
          var tV;
          pV === XV && (0, IV.updateAnalyticsConsent)(PV && !0 === (null === (tV = VV.nonIabVendorConsents) || void 0 === tV ? void 0 : tV[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const jV = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class ZV extends tV.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = jV
      }
      static async setup() {
        return (0, fV.canonicaliseZonesWhenIdle)(jV), (0, IV.setUpGtag)({
            tcfCmp: !0
          }), await (0, pV.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void gV(window.__tcfapi);
            let VV = 0;
            const XV = window.setInterval((() => {
              VV++;
              const PV = window.__tcfapi;
              PV ? (window.clearInterval(XV), gV(PV)) : VV >= 150 && window.clearInterval(XV)
            }), 200)
          }(), new ZV
      }
      playRewarded(VV, XV) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const PV = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: PV
            })
          })), window.adStartSoPause(VV, {
            onFailCb: XV
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), XV()
      }
      playVideoAd(VV, XV) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (XV ? ` (alias: ${XV})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: XV
          })
        })), window.adStartSoPause(VV)) : (VV(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(VV) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: XV,
          alias: PV
        } = VV;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: XV,
            alias: PV
          })
        })), console.log("AD: Requested aip banner", document.getElementById(VV.divId), PV ? `(alias: ${PV})` : "")
      }
      clearBanner(VV) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(VV.divId)
        })), console.log(`AD: Clearing aip banner ad ${VV.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(VV, XV) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(VV.divId, XV)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(VV, XV) {
            XV.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);