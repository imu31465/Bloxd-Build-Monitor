export const id = 176;
export const ids = [176];
export const modules = {
  8808: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      AdMobSdkAdaptor: () => ox
    });
    var Zx = gx(1622),
      Px = gx(24),
      Ux = gx(6264),
      bx = gx(2087),
      Fx = gx(2119),
      fx = gx(897),
      zx = gx(1816),
      kx = gx(1829),
      sx = gx(1825);

    function ax(xx, px, gx) {
      try {
        (0, kx.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: xx,
          durationMs: (0, sx.c)(px, fx.U),
          ...void 0 !== gx && {
            elementValue: gx
          },
          ...(0, zx.d)()
        })
      } catch (Zx) {
        console.error("App ad milestones failed:", Zx)
      }
    }
    const wx = new Set(["busy", "unsupported", "notInApp"]);
    const Nx = [];
    let lx = !1;

    function Ix(xx) {
      const px = Nx.find((px => px.requestName === xx));
      void 0 === px || px.opened || (px.opened = !0, ax("app_ad_opened", performance.now() - px.requestedAtMs))
    }

    function cx(xx, px, gx, Zx, Px) {
      const Ux = performance.now();
      queueMicrotask((() => {
        ! function(xx, px, gx, Zx, Px, Ux) {
          ax("app_ad_requested", gx, xx), lx || (lx = !0, (0, bx.observeAppRequestProgress)(Ix));
          const fx = {
            requestName: px,
            requestedAtMs: gx,
            opened: !1
          };
          Nx.push(fx);
          let zx = !1;
          const kx = () => {
            !zx && document.hidden && (zx = !0, ax("app_ad_hidden_proxy", performance.now() - gx))
          };
          document.addEventListener("visibilitychange", kx);
          let sx = "error";
          Zx.then((xx => {
            sx = Ux(xx), vx(fx, kx)
          }), (xx => {
            sx = function(xx) {
              return xx instanceof Fx.d ? "timeout" === xx.code ? "timeout" : wx.has(xx.code) ? "refused" : "error" : "error"
            }(xx), vx(fx, kx)
          })), Px.finally((() => {
            ax("app_ad_closed", performance.now() - gx, sx)
          }))
        }(xx, px, Ux, gx, Zx, Px)
      }))
    }

    function vx(xx, px) {
      document.removeEventListener("visibilitychange", px), Nx.splice(Nx.indexOf(xx), 1)
    }
    var dx = gx(825),
      Yx = gx(5568),
      qx = gx(488),
      hx = gx(2143);
    const nx = {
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
    class ox extends Zx.d {
      constructor(xx) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = nx[xx], bx.appBridge.on("ads.bannerStatus", (xx => {
          let {
            placementId: px,
            shown: gx,
            error: Zx
          } = xx;
          const Px = !this.bannerFirstResponseSeen.has(px);
          this.bannerFirstResponseSeen.add(px), Px ? ((0, hx.j)(gx), gx ? console.log(`AD ${px}: AdMob banner loaded`) : console.warn(`AD ${px}: AdMob banner failed to load: ${Zx}`)) : gx || console.warn(`AD ${px}: AdMob banner refresh failed: ${Zx}`)
        }))
      }
      static async setup() {
        const xx = "mobileIos" === dx.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${xx}`), new ox(xx)
      }
      muteGameDuring(xx) {
        return this.fullScreenAdsInFlight++, Px.e.set({
          soundOnFromAd: !1
        }), xx.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Px.e.set({
            soundOnFromAd: !0
          }), Ux.c.recoverAudio())
        }))
      }
      playRewarded(xx, px) {
        const gx = this.adUnitIds.rewarded,
          Zx = bx.appBridge.request("ads.showRewarded", {
            placementId: gx
          });
        cx("rewarded", "ads.showRewarded", Zx, this.muteGameDuring(Zx).then((gx => {
          let {
            rewarded: Zx
          } = gx;
          Zx ? xx() : px()
        }), (xx => {
          console.warn(`AD ${gx}: AdMob rewarded failed:`, xx), px()
        })), (xx => {
          let {
            rewarded: px
          } = xx;
          return px ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(xx, px) {
        const gx = this.adUnitIds.interstitial,
          Zx = bx.appBridge.request("ads.showInterstitial", {
            placementId: gx
          });
        cx(px, "ads.showInterstitial", Zx, this.muteGameDuring(Zx).then((() => {
          xx()
        }), (px => {
          console.warn(`AD ${gx}: AdMob interstitial failed:`, px), xx()
        })), (xx => {
          let {
            shown: px
          } = xx;
          return px ? "shown" : "not_shown"
        }))
      }
      renderBanner(xx) {
        const px = (0, Yx.b)(xx),
          gx = this.adUnitIds.banners[px];
        if (void 0 === gx) return;
        const Zx = document.getElementById(xx.divId);
        if (!Zx) return void console.warn(`AD ${px}: AdMob renderBanner called but div ${xx.divId} is not in DOM`);
        const Px = Zx.getBoundingClientRect(),
          Ux = window.innerWidth,
          Fx = window.innerHeight;
        if (0 === Ux || 0 === Fx) return void console.warn(`AD ${px}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const fx = {
          x1: qx.d.clamp(Px.left / Ux * 100, 0, 100),
          y1: qx.d.clamp(Px.top / Fx * 100, 0, 100),
          x2: qx.d.clamp(Px.right / Ux * 100, 0, 100),
          y2: qx.d.clamp(Px.bottom / Fx * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(px, gx), console.log(`AD ${px}: AdMob renderBanner placementId=${gx} box=`, fx), (0, hx.h)("site_sdk"), bx.appBridge.emit("ads.showBanner", {
          placementId: gx,
          ...fx
        })
      }
      clearBanner(xx) {
        const px = (0, Yx.b)(xx),
          gx = this.bannerPlacementByBloxdId.get(px);
        void 0 !== gx && (this.bannerPlacementByBloxdId.delete(px), this.bannerFirstResponseSeen.delete(gx), console.log(`AD ${px}: AdMob clearBanner placementId=${gx}`), bx.appBridge.emit("ads.hideBanner", {
          placementId: gx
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