export const id = 171;
export const ids = [171];
export const modules = {
  8396: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      AdMobSdkAdaptor: () => GU
    });
    var tU = FU(1643),
      aU = FU(22),
      gU = FU(2085),
      pU = FU(2123),
      nU = FU(209),
      NU = FU(1836),
      dU = FU(1843),
      AU = FU(1841);

    function oU(UU, uU, FU) {
      try {
        (0, dU.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: UU,
          durationMs: (0, AU.c)(uU, nU.V),
          ...void 0 !== FU && {
            elementValue: FU
          },
          ...(0, NU.b)()
        })
      } catch (tU) {
        console.error("App ad milestones failed:", tU)
      }
    }
    const WU = new Set(["busy", "unsupported", "notInApp"]);
    const KU = [];
    let xU = !1;

    function LU(UU) {
      const uU = KU.find((uU => uU.requestName === UU));
      void 0 === uU || uU.opened || (uU.opened = !0, oU("app_ad_opened", performance.now() - uU.requestedAtMs))
    }

    function eU(UU, uU, FU, tU, aU) {
      const nU = performance.now();
      queueMicrotask((() => {
        ! function(UU, uU, FU, tU, aU, nU) {
          oU("app_ad_requested", FU, UU), xU || (xU = !0, (0, gU.observeAppRequestProgress)(LU));
          const NU = {
            requestName: uU,
            requestedAtMs: FU,
            opened: !1
          };
          KU.push(NU);
          let dU = !1;
          const AU = () => {
            !dU && document.hidden && (dU = !0, oU("app_ad_hidden_proxy", performance.now() - FU))
          };
          document.addEventListener("visibilitychange", AU);
          let eU = "error";
          tU.then((UU => {
            eU = nU(UU), bU(NU, AU)
          }), (UU => {
            eU = function(UU) {
              return UU instanceof pU.e ? "timeout" === UU.code ? "timeout" : WU.has(UU.code) ? "refused" : "error" : "error"
            }(UU), bU(NU, AU)
          })), aU.finally((() => {
            oU("app_ad_closed", performance.now() - FU, eU)
          }))
        }(UU, uU, nU, FU, tU, aU)
      }))
    }

    function bU(UU, uU) {
      document.removeEventListener("visibilitychange", uU), KU.splice(KU.indexOf(UU), 1)
    }
    var qU = FU(147),
      CU = FU(5521),
      vU = FU(384),
      iU = FU(2144);
    const sU = {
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
    class GU extends tU.c {
      constructor(UU) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = sU[UU], gU.appBridge.on("ads.bannerStatus", (UU => {
          let {
            placementId: uU,
            shown: FU,
            error: tU
          } = UU;
          const aU = !this.bannerFirstResponseSeen.has(uU);
          this.bannerFirstResponseSeen.add(uU), aU ? ((0, iU.n)(FU), FU ? console.log(`AD ${uU}: AdMob banner loaded`) : console.warn(`AD ${uU}: AdMob banner failed to load: ${tU}`)) : FU || console.warn(`AD ${uU}: AdMob banner refresh failed: ${tU}`)
        }))
      }
      static async setup() {
        const UU = "mobileIos" === qU.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${UU}`), new GU(UU)
      }
      muteGameDuring(UU) {
        return this.fullScreenAdsInFlight++, aU.d.set({
          soundOnFromAd: !1
        }), UU.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && aU.d.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(UU, uU) {
        const FU = this.adUnitIds.rewarded,
          tU = gU.appBridge.request("ads.showRewarded", {
            placementId: FU
          });
        eU("rewarded", "ads.showRewarded", tU, this.muteGameDuring(tU).then((FU => {
          let {
            rewarded: tU
          } = FU;
          tU ? UU() : uU()
        }), (UU => {
          console.warn(`AD ${FU}: AdMob rewarded failed:`, UU), uU()
        })), (UU => {
          let {
            rewarded: uU
          } = UU;
          return uU ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(UU, uU) {
        const FU = this.adUnitIds.interstitial,
          tU = gU.appBridge.request("ads.showInterstitial", {
            placementId: FU
          });
        eU(uU, "ads.showInterstitial", tU, this.muteGameDuring(tU).then((() => {
          UU()
        }), (uU => {
          console.warn(`AD ${FU}: AdMob interstitial failed:`, uU), UU()
        })), (UU => {
          let {
            shown: uU
          } = UU;
          return uU ? "shown" : "not_shown"
        }))
      }
      renderBanner(UU) {
        const uU = (0, CU.d)(UU),
          FU = this.adUnitIds.banners[uU];
        if (void 0 === FU) return;
        const tU = document.getElementById(UU.divId);
        if (!tU) return void console.warn(`AD ${uU}: AdMob renderBanner called but div ${UU.divId} is not in DOM`);
        const aU = tU.getBoundingClientRect(),
          pU = window.innerWidth,
          nU = window.innerHeight;
        if (0 === pU || 0 === nU) return void console.warn(`AD ${uU}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const NU = {
          x1: vU.c.clamp(aU.left / pU * 100, 0, 100),
          y1: vU.c.clamp(aU.top / nU * 100, 0, 100),
          x2: vU.c.clamp(aU.right / pU * 100, 0, 100),
          y2: vU.c.clamp(aU.bottom / nU * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(uU, FU), console.log(`AD ${uU}: AdMob renderBanner placementId=${FU} box=`, NU), (0, iU.k)("site_sdk"), gU.appBridge.emit("ads.showBanner", {
          placementId: FU,
          ...NU
        })
      }
      clearBanner(UU) {
        const uU = (0, CU.d)(UU),
          FU = this.bannerPlacementByBloxdId.get(uU);
        void 0 !== FU && (this.bannerPlacementByBloxdId.delete(uU), this.bannerFirstResponseSeen.delete(FU), console.log(`AD ${uU}: AdMob clearBanner placementId=${FU}`), gU.appBridge.emit("ads.hideBanner", {
          placementId: FU
        }))
      }
      canShowBloxdAd(UU) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);