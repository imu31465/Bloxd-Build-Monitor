export const id = 173;
export const ids = [173];
export const modules = {
  8017: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      AdinPlaySdkAdaptor: () => Rr
    });
    var pr = tr(1508),
      sr = tr(1293),
      Kr = tr(231),
      Cr = tr(4314),
      br = tr(4318);

    function kr(rr) {
      let Lr = 0;
      rr("addEventListener", 2, ((rr, tr) => {
        if (!tr) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === rr.gdprApplies && (0, Cr.noteNoGdprChoiceComing)();
        const pr = function(rr) {
          const Lr = "useractioncomplete" === rr.eventStatus || "tcloaded" === rr.eventStatus && !!rr.tcString;
          return rr.gdprApplies && Lr ? br.e.every((Lr => !0 === rr.purpose.consents[Lr])) : null
        }(rr);
        if (null === pr) return;
        const sr = ++Lr;
        if (!pr) return void(0, Cr.updateAnalyticsConsent)(!1);
        const Kr = window.__tcfapi;
        Kr ? Kr("getNonIABVendorConsents", 2, ((rr, tr) => {
          var pr;
          sr === Lr && (0, Cr.updateAnalyticsConsent)(tr && !0 === (null === (pr = rr.nonIabVendorConsents) || void 0 === pr ? void 0 : pr[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const Sr = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class Rr extends pr.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Sr
      }
      static async setup() {
        return (0, Kr.canonicaliseZonesWhenIdle)(Sr), (0, Cr.setUpGtag)({
            tcfCmp: !0
          }), await (0, sr.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void kr(window.__tcfapi);
            let rr = 0;
            const Lr = window.setInterval((() => {
              rr++;
              const tr = window.__tcfapi;
              tr ? (window.clearInterval(Lr), kr(tr)) : rr >= 150 && window.clearInterval(Lr)
            }), 200)
          }(), new Rr
      }
      playRewarded(rr, Lr) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const tr = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: tr
            })
          })), window.adStartSoPause(rr, {
            onFailCb: Lr
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Lr()
      }
      playVideoAd(rr, Lr) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Lr ? ` (alias: ${Lr})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Lr
          })
        })), window.adStartSoPause(rr)) : (rr(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(rr) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Lr,
          alias: tr
        } = rr;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Lr,
            alias: tr
          })
        })), console.log("AD: Requested aip banner", document.getElementById(rr.divId), tr ? `(alias: ${tr})` : "")
      }
      clearBanner(rr) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(rr.divId)
        })), console.log(`AD: Clearing aip banner ad ${rr.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(rr, Lr) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(rr.divId, Lr)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(rr, Lr) {
            Lr.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);