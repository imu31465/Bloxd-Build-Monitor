export const id = 192;
export const ids = [192];
export const modules = {
  9185: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      AdMobSdkAdaptor: () => Ax
    });
    var Kx = Hx(1639),
      rx = Hx(25),
      vx = Hx(6606),
      Bx = Hx(2125),
      ox = Hx(2157),
      fx = Hx(864),
      cx = Hx(1820),
      Tx = Hx(1830),
      px = Hx(1828);

    function hx(xx, Ex, Hx) {
      try {
        (0, Tx.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: xx,
          durationMs: (0, px.e)(Ex, fx.S),
          ...void 0 !== Hx && {
            elementValue: Hx
          },
          ...(0, cx.b)()
        })
      } catch (Kx) {
        console.error("App ad milestones failed:", Kx)
      }
    }
    const Px = new Set(["busy", "unsupported", "notInApp"]);
    const Zx = [];
    let jx = !1;

    function Yx(xx) {
      const Ex = Zx.find((Ex => Ex.requestName === xx));
      void 0 === Ex || Ex.opened || (Ex.opened = !0, hx("app_ad_opened", performance.now() - Ex.requestedAtMs))
    }

    function Sx(xx, Ex, Hx, Kx, rx) {
      const vx = performance.now();
      queueMicrotask((() => {
        ! function(xx, Ex, Hx, Kx, rx, vx) {
          hx("app_ad_requested", Hx, xx), jx || (jx = !0, (0, Bx.observeAppRequestProgress)(Yx));
          const fx = {
            requestName: Ex,
            requestedAtMs: Hx,
            opened: !1
          };
          Zx.push(fx);
          let cx = !1;
          const Tx = () => {
            !cx && document.hidden && (cx = !0, hx("app_ad_hidden_proxy", performance.now() - Hx))
          };
          document.addEventListener("visibilitychange", Tx);
          let px = "error";
          Kx.then((xx => {
            px = vx(xx), dx(fx, Tx)
          }), (xx => {
            px = function(xx) {
              return xx instanceof ox.b ? "timeout" === xx.code ? "timeout" : Px.has(xx.code) ? "refused" : "error" : "error"
            }(xx), dx(fx, Tx)
          })), rx.finally((() => {
            hx("app_ad_closed", performance.now() - Hx, px)
          }))
        }(xx, Ex, vx, Hx, Kx, rx)
      }))
    }

    function dx(xx, Ex) {
      document.removeEventListener("visibilitychange", Ex), Zx.splice(Zx.indexOf(xx), 1)
    }
    var Gx = Hx(799),
      ux = Hx(5969),
      ax = Hx(468),
      Rx = Hx(2173);
    const tx = {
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
    class Ax extends Kx.d {
      constructor(xx) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = tx[xx], Bx.appBridge.on("ads.bannerStatus", (xx => {
          let {
            placementId: Ex,
            shown: Hx,
            error: Kx
          } = xx;
          const rx = !this.bannerFirstResponseSeen.has(Ex);
          this.bannerFirstResponseSeen.add(Ex), rx ? ((0, Rx.h)(Hx), Hx ? console.log(`AD ${Ex}: AdMob banner loaded`) : console.warn(`AD ${Ex}: AdMob banner failed to load: ${Kx}`)) : Hx || console.warn(`AD ${Ex}: AdMob banner refresh failed: ${Kx}`)
        }))
      }
      static async setup() {
        const xx = "mobileIos" === Gx.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${xx}`), new Ax(xx)
      }
      muteGameDuring(xx) {
        return this.fullScreenAdsInFlight++, rx.d.set({
          soundOnFromAd: !1
        }), xx.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (rx.d.set({
            soundOnFromAd: !0
          }), vx.d.recoverAudio())
        }))
      }
      playRewarded(xx, Ex) {
        const Hx = this.adUnitIds.rewarded,
          Kx = Bx.appBridge.request("ads.showRewarded", {
            placementId: Hx
          });
        Sx("rewarded", "ads.showRewarded", Kx, this.muteGameDuring(Kx).then((Hx => {
          let {
            rewarded: Kx
          } = Hx;
          Kx ? xx() : Ex()
        }), (xx => {
          console.warn(`AD ${Hx}: AdMob rewarded failed:`, xx), Ex()
        })), (xx => {
          let {
            rewarded: Ex
          } = xx;
          return Ex ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(xx, Ex) {
        const Hx = this.adUnitIds.interstitial,
          Kx = Bx.appBridge.request("ads.showInterstitial", {
            placementId: Hx
          });
        Sx(Ex, "ads.showInterstitial", Kx, this.muteGameDuring(Kx).then((() => {
          xx()
        }), (Ex => {
          console.warn(`AD ${Hx}: AdMob interstitial failed:`, Ex), xx()
        })), (xx => {
          let {
            shown: Ex
          } = xx;
          return Ex ? "shown" : "not_shown"
        }))
      }
      renderBanner(xx) {
        const Ex = (0, ux.c)(xx),
          Hx = this.adUnitIds.banners[Ex];
        if (void 0 === Hx) return;
        const Kx = document.getElementById(xx.divId);
        if (!Kx) return void console.warn(`AD ${Ex}: AdMob renderBanner called but div ${xx.divId} is not in DOM`);
        const rx = Kx.getBoundingClientRect(),
          vx = window.innerWidth,
          ox = window.innerHeight;
        if (0 === vx || 0 === ox) return void console.warn(`AD ${Ex}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const fx = {
          x1: ax.e.clamp(rx.left / vx * 100, 0, 100),
          y1: ax.e.clamp(rx.top / ox * 100, 0, 100),
          x2: ax.e.clamp(rx.right / vx * 100, 0, 100),
          y2: ax.e.clamp(rx.bottom / ox * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Ex, Hx), console.log(`AD ${Ex}: AdMob renderBanner placementId=${Hx} box=`, fx), (0, Rx.e)("site_sdk"), Bx.appBridge.emit("ads.showBanner", {
          placementId: Hx,
          ...fx
        })
      }
      clearBanner(xx) {
        const Ex = (0, ux.c)(xx),
          Hx = this.bannerPlacementByBloxdId.get(Ex);
        void 0 !== Hx && (this.bannerPlacementByBloxdId.delete(Ex), this.bannerFirstResponseSeen.delete(Hx), console.log(`AD ${Ex}: AdMob clearBanner placementId=${Hx}`), Bx.appBridge.emit("ads.hideBanner", {
          placementId: Hx
        }))
      }
      canShowBloxdAd(xx) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);