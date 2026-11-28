export const id = 172;
export const ids = [172];
export const modules = {
  7810: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      AdMobSdkAdaptor: () => hJ
    });
    var eJ = cJ(1382),
      sJ = cJ(16),
      nJ = cJ(1813),
      WJ = cJ(119),
      PJ = cJ(4813),
      xJ = cJ(378),
      FJ = cJ(1871);
    const iJ = {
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
    class hJ extends eJ.e {
      constructor(JJ) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = iJ[JJ], nJ.e.on("ads.bannerStatus", (JJ => {
          let {
            placementId: ZJ,
            shown: cJ,
            error: eJ
          } = JJ;
          const sJ = !this.bannerFirstResponseSeen.has(ZJ);
          this.bannerFirstResponseSeen.add(ZJ), sJ ? ((0, FJ.n)(cJ), cJ ? console.log(`AD ${ZJ}: AdMob banner loaded`) : console.warn(`AD ${ZJ}: AdMob banner failed to load: ${eJ}`)) : cJ || console.warn(`AD ${ZJ}: AdMob banner refresh failed: ${eJ}`)
        }))
      }
      static async setup() {
        const JJ = "mobileIos" === WJ.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${JJ}`), new hJ(JJ)
      }
      muteGameDuring(JJ) {
        return this.fullScreenAdsInFlight++, sJ.d.set({
          soundOnFromAd: !1
        }), JJ.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && sJ.d.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(JJ, ZJ) {
        const cJ = this.adUnitIds.rewarded;
        this.muteGameDuring(nJ.e.request("ads.showRewarded", {
          placementId: cJ
        })).then((cJ => {
          let {
            rewarded: eJ
          } = cJ;
          eJ ? JJ() : ZJ()
        }), (JJ => {
          console.warn(`AD ${cJ}: AdMob rewarded failed:`, JJ), ZJ()
        }))
      }
      playVideoAd(JJ, ZJ) {
        const cJ = this.adUnitIds.interstitial;
        this.muteGameDuring(nJ.e.request("ads.showInterstitial", {
          placementId: cJ
        })).then((() => {
          JJ()
        }), (ZJ => {
          console.warn(`AD ${cJ}: AdMob interstitial failed:`, ZJ), JJ()
        }))
      }
      renderBanner(JJ) {
        const ZJ = (0, PJ.c)(JJ),
          cJ = this.adUnitIds.banners[ZJ];
        if (void 0 === cJ) return;
        const eJ = document.getElementById(JJ.divId);
        if (!eJ) return void console.warn(`AD ${ZJ}: AdMob renderBanner called but div ${JJ.divId} is not in DOM`);
        const sJ = eJ.getBoundingClientRect(),
          WJ = window.innerWidth,
          iJ = window.innerHeight;
        if (0 === WJ || 0 === iJ) return void console.warn(`AD ${ZJ}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const hJ = {
          x1: xJ.e.clamp(sJ.left / WJ * 100, 0, 100),
          y1: xJ.e.clamp(sJ.top / iJ * 100, 0, 100),
          x2: xJ.e.clamp(sJ.right / WJ * 100, 0, 100),
          y2: xJ.e.clamp(sJ.bottom / iJ * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(ZJ, cJ), console.log(`AD ${ZJ}: AdMob renderBanner placementId=${cJ} box=`, hJ), (0, FJ.k)("site_sdk"), nJ.e.emit("ads.showBanner", {
          placementId: cJ,
          ...hJ
        })
      }
      clearBanner(JJ) {
        const ZJ = (0, PJ.c)(JJ),
          cJ = this.bannerPlacementByBloxdId.get(ZJ);
        void 0 !== cJ && (this.bannerPlacementByBloxdId.delete(ZJ), this.bannerFirstResponseSeen.delete(cJ), console.log(`AD ${ZJ}: AdMob clearBanner placementId=${cJ}`), nJ.e.emit("ads.hideBanner", {
          placementId: cJ
        }))
      }
      canShowBloxdAd(JJ) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);