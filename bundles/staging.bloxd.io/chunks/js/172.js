export const id = 172;
export const ids = [172];
export const modules = {
  7721: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      AdMobSdkAdaptor: () => dX
    });
    var fX = CX(1451),
      aX = CX(23),
      nX = CX(1864),
      AX = CX(148),
      oX = CX(4724),
      iX = CX(395),
      LX = CX(1912);
    const cX = {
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
    class dX extends fX.e {
      constructor(XX) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = cX[XX], nX.e.on("ads.bannerStatus", (XX => {
          let {
            placementId: RX,
            shown: CX,
            error: fX
          } = XX;
          const aX = !this.bannerFirstResponseSeen.has(RX);
          this.bannerFirstResponseSeen.add(RX), aX ? ((0, LX.k)(CX), CX ? console.log(`AD ${RX}: AdMob banner loaded`) : console.warn(`AD ${RX}: AdMob banner failed to load: ${fX}`)) : CX || console.warn(`AD ${RX}: AdMob banner refresh failed: ${fX}`)
        }))
      }
      static async setup() {
        const XX = "mobileIos" === AX.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${XX}`), new dX(XX)
      }
      muteGameDuring(XX) {
        return this.fullScreenAdsInFlight++, aX.d.set({
          soundOnFromAd: !1
        }), XX.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && aX.d.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(XX, RX) {
        const CX = this.adUnitIds.rewarded;
        this.muteGameDuring(nX.e.request("ads.showRewarded", {
          placementId: CX
        })).then((CX => {
          let {
            rewarded: fX
          } = CX;
          fX ? XX() : RX()
        }), (XX => {
          console.warn(`AD ${CX}: AdMob rewarded failed:`, XX), RX()
        }))
      }
      playVideoAd(XX, RX) {
        const CX = this.adUnitIds.interstitial;
        this.muteGameDuring(nX.e.request("ads.showInterstitial", {
          placementId: CX
        })).then((() => {
          XX()
        }), (RX => {
          console.warn(`AD ${CX}: AdMob interstitial failed:`, RX), XX()
        }))
      }
      renderBanner(XX) {
        const RX = (0, oX.e)(XX),
          CX = this.adUnitIds.banners[RX];
        if (void 0 === CX) return;
        const fX = document.getElementById(XX.divId);
        if (!fX) return void console.warn(`AD ${RX}: AdMob renderBanner called but div ${XX.divId} is not in DOM`);
        const aX = fX.getBoundingClientRect(),
          AX = window.innerWidth,
          cX = window.innerHeight;
        if (0 === AX || 0 === cX) return void console.warn(`AD ${RX}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const dX = {
          x1: iX.e.clamp(aX.left / AX * 100, 0, 100),
          y1: iX.e.clamp(aX.top / cX * 100, 0, 100),
          x2: iX.e.clamp(aX.right / AX * 100, 0, 100),
          y2: iX.e.clamp(aX.bottom / cX * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(RX, CX), console.log(`AD ${RX}: AdMob renderBanner placementId=${CX} box=`, dX), (0, LX.g)("site_sdk"), nX.e.emit("ads.showBanner", {
          placementId: CX,
          ...dX
        })
      }
      clearBanner(XX) {
        const RX = (0, oX.e)(XX),
          CX = this.bannerPlacementByBloxdId.get(RX);
        void 0 !== CX && (this.bannerPlacementByBloxdId.delete(RX), this.bannerFirstResponseSeen.delete(CX), console.log(`AD ${RX}: AdMob clearBanner placementId=${CX}`), nX.e.emit("ads.hideBanner", {
          placementId: CX
        }))
      }
      canShowBloxdAd(XX) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);