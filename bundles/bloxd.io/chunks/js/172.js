export const id = 172;
export const ids = [172];
export const modules = {
  7696: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      AdMobSdkAdaptor: () => Vt
    });
    var dt = bt(1399),
      qt = bt(16),
      Kt = bt(1819),
      Wt = bt(111),
      Dt = bt(4739),
      Qt = bt(348),
      Ct = bt(1868);
    const Jt = {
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
    class Vt extends dt.b {
      constructor(tt) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Jt[tt], Kt.c.on("ads.bannerStatus", (tt => {
          let {
            placementId: jt,
            shown: bt,
            error: dt
          } = tt;
          const qt = !this.bannerFirstResponseSeen.has(jt);
          this.bannerFirstResponseSeen.add(jt), qt ? ((0, Ct.i)(bt), bt ? console.log(`AD ${jt}: AdMob banner loaded`) : console.warn(`AD ${jt}: AdMob banner failed to load: ${dt}`)) : bt || console.warn(`AD ${jt}: AdMob banner refresh failed: ${dt}`)
        }))
      }
      static async setup() {
        const tt = "mobileIos" === Wt.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${tt}`), new Vt(tt)
      }
      muteGameDuring(tt) {
        return this.fullScreenAdsInFlight++, qt.e.set({
          soundOnFromAd: !1
        }), tt.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && qt.e.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(tt, jt) {
        const bt = this.adUnitIds.rewarded;
        this.muteGameDuring(Kt.c.request("ads.showRewarded", {
          placementId: bt
        })).then((bt => {
          let {
            rewarded: dt
          } = bt;
          dt ? tt() : jt()
        }), (tt => {
          console.warn(`AD ${bt}: AdMob rewarded failed:`, tt), jt()
        }))
      }
      playVideoAd(tt, jt) {
        const bt = this.adUnitIds.interstitial;
        this.muteGameDuring(Kt.c.request("ads.showInterstitial", {
          placementId: bt
        })).then((() => {
          tt()
        }), (jt => {
          console.warn(`AD ${bt}: AdMob interstitial failed:`, jt), tt()
        }))
      }
      renderBanner(tt) {
        const jt = (0, Dt.c)(tt),
          bt = this.adUnitIds.banners[jt];
        if (void 0 === bt) return;
        const dt = document.getElementById(tt.divId);
        if (!dt) return void console.warn(`AD ${jt}: AdMob renderBanner called but div ${tt.divId} is not in DOM`);
        const qt = dt.getBoundingClientRect(),
          Wt = window.innerWidth,
          Jt = window.innerHeight;
        if (0 === Wt || 0 === Jt) return void console.warn(`AD ${jt}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const Vt = {
          x1: Qt.e.clamp(qt.left / Wt * 100, 0, 100),
          y1: Qt.e.clamp(qt.top / Jt * 100, 0, 100),
          x2: Qt.e.clamp(qt.right / Wt * 100, 0, 100),
          y2: Qt.e.clamp(qt.bottom / Jt * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(jt, bt), console.log(`AD ${jt}: AdMob renderBanner placementId=${bt} box=`, Vt), (0, Ct.h)("site_sdk"), Kt.c.emit("ads.showBanner", {
          placementId: bt,
          ...Vt
        })
      }
      clearBanner(tt) {
        const jt = (0, Dt.c)(tt),
          bt = this.bannerPlacementByBloxdId.get(jt);
        void 0 !== bt && (this.bannerPlacementByBloxdId.delete(jt), this.bannerFirstResponseSeen.delete(bt), console.log(`AD ${jt}: AdMob clearBanner placementId=${bt}`), Kt.c.emit("ads.hideBanner", {
          placementId: bt
        }))
      }
      canShowBloxdAd(tt) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);