export const id = 171;
export const ids = [171];
export const modules = {
  8537: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      AdMobSdkAdaptor: () => fF
    });
    var KF = IF(1579),
      sF = IF(26),
      AF = IF(1967),
      uF = IF(2004),
      iF = IF(867),
      bF = IF(1747),
      oF = IF(1752),
      rF = IF(1749);

    function GF(FF, cF, IF) {
      try {
        (0, oF.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: FF,
          durationMs: (0, rF.b)(cF, iF.T),
          ...void 0 !== IF && {
            elementValue: IF
          },
          ...(0, bF.b)()
        })
      } catch (KF) {
        console.error("App ad milestones failed:", KF)
      }
    }
    const kF = new Set(["busy", "unsupported", "notInApp"]);
    const QF = [];
    let YF = !1;

    function zF(FF) {
      const cF = QF.find((cF => cF.requestName === FF));
      void 0 === cF || cF.opened || (cF.opened = !0, GF("app_ad_opened", performance.now() - cF.requestedAtMs))
    }

    function BF(FF, cF, IF, KF, sF) {
      const iF = performance.now();
      queueMicrotask((() => {
        ! function(FF, cF, IF, KF, sF, iF) {
          GF("app_ad_requested", IF, FF), YF || (YF = !0, (0, AF.observeAppRequestProgress)(zF));
          const bF = {
            requestName: cF,
            requestedAtMs: IF,
            opened: !1
          };
          QF.push(bF);
          let oF = !1;
          const rF = () => {
            !oF && document.hidden && (oF = !0, GF("app_ad_hidden_proxy", performance.now() - IF))
          };
          document.addEventListener("visibilitychange", rF);
          let BF = "error";
          KF.then((FF => {
            BF = iF(FF), JF(bF, rF)
          }), (FF => {
            BF = function(FF) {
              return FF instanceof uF.d ? "timeout" === FF.code ? "timeout" : kF.has(FF.code) ? "refused" : "error" : "error"
            }(FF), JF(bF, rF)
          })), sF.finally((() => {
            GF("app_ad_closed", performance.now() - IF, BF)
          }))
        }(FF, cF, iF, IF, KF, sF)
      }))
    }

    function JF(FF, cF) {
      document.removeEventListener("visibilitychange", cF), QF.splice(QF.indexOf(FF), 1)
    }
    var SF = IF(810),
      VF = IF(5289),
      tF = IF(450),
      RF = IF(2023);
    const pF = {
      mobileAndroid: {
        banners: {
          leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
          leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
          leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
          skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
          skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
          square_1: "ca-app-pub-5991928098122027/6381115670"
        },
        rewarded: "ca-app-pub-5991928098122027/5726886857",
        interstitial: "ca-app-pub-5991928098122027/1979213537"
      },
      mobileIos: {
        banners: {
          leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
          leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
          leaderboard_5: "ca-app-pub-5991928098122027/7518781992",
          skyscraper_1: "ca-app-pub-5991928098122027/8344778507",
          skyscraper_2: "ca-app-pub-5991928098122027/3781201590",
          square_1: "ca-app-pub-5991928098122027/2468119924"
        },
        rewarded: "ca-app-pub-5991928098122027/5014392212",
        interstitial: "ca-app-pub-5991928098122027/4405533493"
      }
    };
    class fF extends KF.c {
      constructor(FF) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = pF[FF], AF.appBridge.on("ads.bannerStatus", (FF => {
          let {
            placementId: cF,
            shown: IF,
            error: KF
          } = FF;
          const sF = !this.bannerFirstResponseSeen.has(cF);
          this.bannerFirstResponseSeen.add(cF), sF ? ((0, RF.m)(IF), IF ? console.log(`AD ${cF}: AdMob banner loaded`) : console.warn(`AD ${cF}: AdMob banner failed to load: ${KF}`)) : IF || console.warn(`AD ${cF}: AdMob banner refresh failed: ${KF}`)
        }))
      }
      static async setup() {
        const FF = "mobileIos" === SF.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${FF}`), new fF(FF)
      }
      muteGameDuring(FF) {
        return this.fullScreenAdsInFlight++, sF.c.set({
          soundOnFromAd: !1
        }), FF.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && sF.c.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(FF, cF) {
        const IF = this.adUnitIds.rewarded,
          KF = AF.appBridge.request("ads.showRewarded", {
            placementId: IF
          });
        BF("rewarded", "ads.showRewarded", KF, this.muteGameDuring(KF).then((IF => {
          let {
            rewarded: KF
          } = IF;
          KF ? FF() : cF()
        }), (FF => {
          console.warn(`AD ${IF}: AdMob rewarded failed:`, FF), cF()
        })), (FF => {
          let {
            rewarded: cF
          } = FF;
          return cF ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(FF, cF) {
        const IF = this.adUnitIds.interstitial,
          KF = AF.appBridge.request("ads.showInterstitial", {
            placementId: IF
          });
        BF(cF, "ads.showInterstitial", KF, this.muteGameDuring(KF).then((() => {
          FF()
        }), (cF => {
          console.warn(`AD ${IF}: AdMob interstitial failed:`, cF), FF()
        })), (FF => {
          let {
            shown: cF
          } = FF;
          return cF ? "shown" : "not_shown"
        }))
      }
      renderBanner(FF) {
        const cF = (0, VF.d)(FF),
          IF = this.adUnitIds.banners[cF];
        if (void 0 === IF) return;
        const KF = document.getElementById(FF.divId);
        if (!KF) return void console.warn(`AD ${cF}: AdMob renderBanner called but div ${FF.divId} is not in DOM`);
        const sF = KF.getBoundingClientRect(),
          uF = window.innerWidth,
          iF = window.innerHeight;
        if (0 === uF || 0 === iF) return void console.warn(`AD ${cF}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const bF = {
          x1: tF.d.clamp(sF.left / uF * 100, 0, 100),
          y1: tF.d.clamp(sF.top / iF * 100, 0, 100),
          x2: tF.d.clamp(sF.right / uF * 100, 0, 100),
          y2: tF.d.clamp(sF.bottom / iF * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(cF, IF), console.log(`AD ${cF}: AdMob renderBanner placementId=${IF} box=`, bF), (0, RF.j)("site_sdk"), AF.appBridge.emit("ads.showBanner", {
          placementId: IF,
          ...bF
        })
      }
      clearBanner(FF) {
        const cF = (0, VF.d)(FF),
          IF = this.bannerPlacementByBloxdId.get(cF);
        void 0 !== IF && (this.bannerPlacementByBloxdId.delete(cF), this.bannerFirstResponseSeen.delete(IF), console.log(`AD ${cF}: AdMob clearBanner placementId=${IF}`), AF.appBridge.emit("ads.hideBanner", {
          placementId: IF
        }))
      }
      canShowBloxdAd(FF) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);