export const id = 176;
export const ids = [176];
export const modules = {
  9099: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      AdMobSdkAdaptor: () => Dt
    });
    var Lt = ht(1608),
      Rt = ht(22),
      At = ht(6639),
      bt = ht(2102),
      Ut = ht(2132),
      Gt = ht(856),
      et = ht(1801),
      kt = ht(1815),
      mt = ht(1809);

    function Tt(tt, pt, ht) {
      try {
        (0, kt.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: tt,
          durationMs: (0, mt.e)(pt, Gt.U),
          ...void 0 !== ht && {
            elementValue: ht
          },
          ...(0, et.c)()
        })
      } catch (Lt) {
        console.error("App ad milestones failed:", Lt)
      }
    }
    const Ot = new Set(["busy", "unsupported", "notInApp"]);
    const rt = [];
    let ft = !1;

    function Kt(tt) {
      const pt = rt.find((pt => pt.requestName === tt));
      void 0 === pt || pt.opened || (pt.opened = !0, Tt("app_ad_opened", performance.now() - pt.requestedAtMs))
    }

    function it(tt, pt, ht, Lt, Rt) {
      const At = performance.now();
      queueMicrotask((() => {
        ! function(tt, pt, ht, Lt, Rt, At) {
          Tt("app_ad_requested", ht, tt), ft || (ft = !0, (0, bt.observeAppRequestProgress)(Kt));
          const Gt = {
            requestName: pt,
            requestedAtMs: ht,
            opened: !1
          };
          rt.push(Gt);
          let et = !1;
          const kt = () => {
            !et && document.hidden && (et = !0, Tt("app_ad_hidden_proxy", performance.now() - ht))
          };
          document.addEventListener("visibilitychange", kt);
          let mt = "error";
          Lt.then((tt => {
            mt = At(tt), qt(Gt, kt)
          }), (tt => {
            mt = function(tt) {
              return tt instanceof Ut.e ? "timeout" === tt.code ? "timeout" : Ot.has(tt.code) ? "refused" : "error" : "error"
            }(tt), qt(Gt, kt)
          })), Rt.finally((() => {
            Tt("app_ad_closed", performance.now() - ht, mt)
          }))
        }(tt, pt, At, ht, Lt, Rt)
      }))
    }

    function qt(tt, pt) {
      document.removeEventListener("visibilitychange", pt), rt.splice(rt.indexOf(tt), 1)
    }
    var ot = ht(781),
      It = ht(5899),
      Qt = ht(432),
      Yt = ht(2157);
    const Bt = {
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
    class Dt extends Lt.c {
      constructor(tt) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Bt[tt], bt.appBridge.on("ads.bannerStatus", (tt => {
          let {
            placementId: pt,
            shown: ht,
            error: Lt
          } = tt;
          const Rt = !this.bannerFirstResponseSeen.has(pt);
          this.bannerFirstResponseSeen.add(pt), Rt ? ((0, Yt.k)(ht), ht ? console.log(`AD ${pt}: AdMob banner loaded`) : console.warn(`AD ${pt}: AdMob banner failed to load: ${Lt}`)) : ht || console.warn(`AD ${pt}: AdMob banner refresh failed: ${Lt}`)
        }))
      }
      static async setup() {
        const tt = "mobileIos" === ot.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${tt}`), new Dt(tt)
      }
      muteGameDuring(tt) {
        return this.fullScreenAdsInFlight++, Rt.b.set({
          soundOnFromAd: !1
        }), tt.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Rt.b.set({
            soundOnFromAd: !0
          }), At.b.recoverAudio())
        }))
      }
      playRewarded(tt, pt) {
        const ht = this.adUnitIds.rewarded,
          Lt = bt.appBridge.request("ads.showRewarded", {
            placementId: ht
          });
        it("rewarded", "ads.showRewarded", Lt, this.muteGameDuring(Lt).then((ht => {
          let {
            rewarded: Lt
          } = ht;
          Lt ? tt() : pt()
        }), (tt => {
          console.warn(`AD ${ht}: AdMob rewarded failed:`, tt), pt()
        })), (tt => {
          let {
            rewarded: pt
          } = tt;
          return pt ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(tt, pt) {
        const ht = this.adUnitIds.interstitial,
          Lt = bt.appBridge.request("ads.showInterstitial", {
            placementId: ht
          });
        it(pt, "ads.showInterstitial", Lt, this.muteGameDuring(Lt).then((() => {
          tt()
        }), (pt => {
          console.warn(`AD ${ht}: AdMob interstitial failed:`, pt), tt()
        })), (tt => {
          let {
            shown: pt
          } = tt;
          return pt ? "shown" : "not_shown"
        }))
      }
      renderBanner(tt) {
        const pt = (0, It.e)(tt),
          ht = this.adUnitIds.banners[pt];
        if (void 0 === ht) return;
        const Lt = document.getElementById(tt.divId);
        if (!Lt) return void console.warn(`AD ${pt}: AdMob renderBanner called but div ${tt.divId} is not in DOM`);
        const Rt = Lt.getBoundingClientRect(),
          At = window.innerWidth,
          Ut = window.innerHeight;
        if (0 === At || 0 === Ut) return void console.warn(`AD ${pt}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const Gt = {
          x1: Qt.d.clamp(Rt.left / At * 100, 0, 100),
          y1: Qt.d.clamp(Rt.top / Ut * 100, 0, 100),
          x2: Qt.d.clamp(Rt.right / At * 100, 0, 100),
          y2: Qt.d.clamp(Rt.bottom / Ut * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(pt, ht), console.log(`AD ${pt}: AdMob renderBanner placementId=${ht} box=`, Gt), (0, Yt.j)("site_sdk"), bt.appBridge.emit("ads.showBanner", {
          placementId: ht,
          ...Gt
        })
      }
      clearBanner(tt) {
        const pt = (0, It.e)(tt),
          ht = this.bannerPlacementByBloxdId.get(pt);
        void 0 !== ht && (this.bannerPlacementByBloxdId.delete(pt), this.bannerFirstResponseSeen.delete(ht), console.log(`AD ${pt}: AdMob clearBanner placementId=${ht}`), bt.appBridge.emit("ads.hideBanner", {
          placementId: ht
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