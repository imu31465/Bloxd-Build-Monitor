export const id = 168;
export const ids = [168];
export const modules = {
  8060: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      AdMobSdkAdaptor: () => Wx
    });
    var rx = Ox(1597),
      Kx = Ox(17),
      hx = Ox(2033),
      cx = Ox(2056),
      Jx = Ox(195),
      tx = Ox(1809),
      Sx = Ox(1816),
      Dx = Ox(1811);

    function ox(xx, Hx, Ox) {
      try {
        (0, Sx.i)({
          type: "milestone",
          milestone: xx,
          durationMs: (0, Dx.d)(Hx, Jx.S),
          ...void 0 !== Ox && {
            elementValue: Ox
          },
          ...(0, tx.d)()
        })
      } catch (rx) {
        console.error("App ad milestones failed:", rx)
      }
    }
    const ix = new Set(["busy", "unsupported", "notInApp"]);
    const Xx = [];
    let Ix = !1;

    function jx(xx) {
      const Hx = Xx.find((Hx => Hx.requestName === xx));
      void 0 === Hx || Hx.opened || (Hx.opened = !0, ox("app_ad_opened", performance.now() - Hx.requestedAtMs))
    }

    function Nx(xx, Hx, Ox, rx, Kx) {
      const Jx = performance.now();
      queueMicrotask((() => {
        ! function(xx, Hx, Ox, rx, Kx, Jx) {
          ox("app_ad_requested", Ox, xx), Ix || (Ix = !0, (0, hx.f)(jx));
          const tx = {
            requestName: Hx,
            requestedAtMs: Ox,
            opened: !1
          };
          Xx.push(tx);
          let Sx = !1;
          const Dx = () => {
            !Sx && document.hidden && (Sx = !0, ox("app_ad_hidden_proxy", performance.now() - Ox))
          };
          document.addEventListener("visibilitychange", Dx);
          let Nx = "error";
          rx.then((xx => {
            Nx = Jx(xx), Ax(tx, Dx)
          }), (xx => {
            Nx = function(xx) {
              return xx instanceof cx.b ? "timeout" === xx.code ? "timeout" : ix.has(xx.code) ? "refused" : "error" : "error"
            }(xx), Ax(tx, Dx)
          })), Kx.finally((() => {
            ox("app_ad_closed", performance.now() - Ox, Nx)
          }))
        }(xx, Hx, Jx, Ox, rx, Kx)
      }))
    }

    function Ax(xx, Hx) {
      document.removeEventListener("visibilitychange", Hx), Xx.splice(Xx.indexOf(xx), 1)
    }
    var fx = Ox(142),
      Tx = Ox(5056),
      ax = Ox(409),
      Px = Ox(2070);
    const zx = {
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
    class Wx extends rx.b {
      constructor(xx) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = zx[xx], hx.c.on("ads.bannerStatus", (xx => {
          let {
            placementId: Hx,
            shown: Ox,
            error: rx
          } = xx;
          const Kx = !this.bannerFirstResponseSeen.has(Hx);
          this.bannerFirstResponseSeen.add(Hx), Kx ? ((0, Px.k)(Ox), Ox ? console.log(`AD ${Hx}: AdMob banner loaded`) : console.warn(`AD ${Hx}: AdMob banner failed to load: ${rx}`)) : Ox || console.warn(`AD ${Hx}: AdMob banner refresh failed: ${rx}`)
        }))
      }
      static async setup() {
        const xx = "mobileIos" === fx.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${xx}`), new Wx(xx)
      }
      muteGameDuring(xx) {
        return this.fullScreenAdsInFlight++, Kx.b.set({
          soundOnFromAd: !1
        }), xx.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && Kx.b.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(xx, Hx) {
        const Ox = this.adUnitIds.rewarded,
          rx = hx.c.request("ads.showRewarded", {
            placementId: Ox
          });
        Nx("rewarded", "ads.showRewarded", rx, this.muteGameDuring(rx).then((Ox => {
          let {
            rewarded: rx
          } = Ox;
          rx ? xx() : Hx()
        }), (xx => {
          console.warn(`AD ${Ox}: AdMob rewarded failed:`, xx), Hx()
        })), (xx => {
          let {
            rewarded: Hx
          } = xx;
          return Hx ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(xx, Hx) {
        const Ox = this.adUnitIds.interstitial,
          rx = hx.c.request("ads.showInterstitial", {
            placementId: Ox
          });
        Nx(Hx, "ads.showInterstitial", rx, this.muteGameDuring(rx).then((() => {
          xx()
        }), (Hx => {
          console.warn(`AD ${Ox}: AdMob interstitial failed:`, Hx), xx()
        })), (xx => {
          let {
            shown: Hx
          } = xx;
          return Hx ? "shown" : "not_shown"
        }))
      }
      renderBanner(xx) {
        const Hx = (0, Tx.b)(xx),
          Ox = this.adUnitIds.banners[Hx];
        if (void 0 === Ox) return;
        const rx = document.getElementById(xx.divId);
        if (!rx) return void console.warn(`AD ${Hx}: AdMob renderBanner called but div ${xx.divId} is not in DOM`);
        const Kx = rx.getBoundingClientRect(),
          cx = window.innerWidth,
          Jx = window.innerHeight;
        if (0 === cx || 0 === Jx) return void console.warn(`AD ${Hx}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const tx = {
          x1: ax.b.clamp(Kx.left / cx * 100, 0, 100),
          y1: ax.b.clamp(Kx.top / Jx * 100, 0, 100),
          x2: ax.b.clamp(Kx.right / cx * 100, 0, 100),
          y2: ax.b.clamp(Kx.bottom / Jx * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Hx, Ox), console.log(`AD ${Hx}: AdMob renderBanner placementId=${Ox} box=`, tx), (0, Px.g)("site_sdk"), hx.c.emit("ads.showBanner", {
          placementId: Ox,
          ...tx
        })
      }
      clearBanner(xx) {
        const Hx = (0, Tx.b)(xx),
          Ox = this.bannerPlacementByBloxdId.get(Hx);
        void 0 !== Ox && (this.bannerPlacementByBloxdId.delete(Hx), this.bannerFirstResponseSeen.delete(Ox), console.log(`AD ${Hx}: AdMob clearBanner placementId=${Ox}`), hx.c.emit("ads.hideBanner", {
          placementId: Ox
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