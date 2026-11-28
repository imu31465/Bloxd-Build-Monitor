export const id = 173;
export const ids = [173];
export const modules = {
  7701: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      AdinPlaySdkAdaptor: () => Jt
    });
    var dt = bt(1399),
      qt = bt(1195),
      Kt = bt(221),
      Wt = bt(4024),
      Dt = bt(4028);

    function Qt(tt) {
      let jt = 0;
      tt("addEventListener", 2, ((tt, bt) => {
        if (!bt) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === tt.gdprApplies && (0, Wt.noteNoGdprChoiceComing)();
        const dt = function(tt) {
          const jt = "useractioncomplete" === tt.eventStatus || "tcloaded" === tt.eventStatus && !!tt.tcString;
          return tt.gdprApplies && jt ? Dt.e.every((jt => !0 === tt.purpose.consents[jt])) : null
        }(tt);
        if (null === dt) return;
        const qt = ++jt;
        if (!dt) return void(0, Wt.updateAnalyticsConsent)(!1);
        const Kt = window.__tcfapi;
        Kt ? Kt("getNonIABVendorConsents", 2, ((tt, bt) => {
          var dt;
          qt === jt && (0, Wt.updateAnalyticsConsent)(bt && !0 === (null === (dt = tt.nonIabVendorConsents) || void 0 === dt ? void 0 : dt[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    const Ct = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class Jt extends dt.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Ct
      }
      static async setup() {
        return (0, Kt.canonicaliseZonesWhenIdle)(Ct), (0, Wt.setUpGtag)({
            tcfCmp: !0
          }), await (0, qt.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Qt(window.__tcfapi);
            let tt = 0;
            const jt = window.setInterval((() => {
              tt++;
              const bt = window.__tcfapi;
              bt ? (window.clearInterval(jt), Qt(bt)) : tt >= 150 && window.clearInterval(jt)
            }), 200)
          }(), new Jt
      }
      playRewarded(tt, jt) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const bt = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: bt
            })
          })), window.adStartSoPause(tt, {
            onFailCb: jt
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), jt()
      }
      playVideoAd(tt, jt) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (jt ? ` (alias: ${jt})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: jt
          })
        })), window.adStartSoPause(tt)) : (tt(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(tt) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: jt,
          alias: bt
        } = tt;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: jt,
            alias: bt
          })
        })), console.log("AD: Requested aip banner", document.getElementById(tt.divId), bt ? `(alias: ${bt})` : "")
      }
      clearBanner(tt) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(tt.divId)
        })), console.log(`AD: Clearing aip banner ad ${tt.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(tt, jt) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(tt.divId, jt)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(tt, jt) {
            jt.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);