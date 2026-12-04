export const id = 171;
export const ids = [171];
export const modules = {
  8442: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      AdMobSdkAdaptor: () => Ws
    });
    var Ps = qs(1647),
      as = qs(25),
      Ys = qs(2059),
      bs = qs(2083),
      gs = qs(891),
      vs = qs(1817),
      Fs = qs(1825),
      zs = qs(1821);

    function Xs(ss, Ms, qs) {
      try {
        (0, Fs.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ss,
          durationMs: (0, zs.c)(Ms, gs.I),
          ...void 0 !== qs && {
            elementValue: qs
          },
          ...(0, vs.c)()
        })
      } catch (Ps) {
        console.error("App ad milestones failed:", Ps)
      }
    }
    const ds = new Set(["busy", "unsupported", "notInApp"]);
    const os = [];
    let Bs = !1;

    function Os(ss) {
      const Ms = os.find((Ms => Ms.requestName === ss));
      void 0 === Ms || Ms.opened || (Ms.opened = !0, Xs("app_ad_opened", performance.now() - Ms.requestedAtMs))
    }

    function is(ss, Ms, qs, Ps, as) {
      const gs = performance.now();
      queueMicrotask((() => {
        ! function(ss, Ms, qs, Ps, as, gs) {
          Xs("app_ad_requested", qs, ss), Bs || (Bs = !0, (0, Ys.observeAppRequestProgress)(Os));
          const vs = {
            requestName: Ms,
            requestedAtMs: qs,
            opened: !1
          };
          os.push(vs);
          let Fs = !1;
          const zs = () => {
            !Fs && document.hidden && (Fs = !0, Xs("app_ad_hidden_proxy", performance.now() - qs))
          };
          document.addEventListener("visibilitychange", zs);
          let is = "error";
          Ps.then((ss => {
            is = gs(ss), Ds(vs, zs)
          }), (ss => {
            is = function(ss) {
              return ss instanceof bs.d ? "timeout" === ss.code ? "timeout" : ds.has(ss.code) ? "refused" : "error" : "error"
            }(ss), Ds(vs, zs)
          })), as.finally((() => {
            Xs("app_ad_closed", performance.now() - qs, is)
          }))
        }(ss, Ms, gs, qs, Ps, as)
      }))
    }

    function Ds(ss, Ms) {
      document.removeEventListener("visibilitychange", Ms), os.splice(os.indexOf(ss), 1)
    }
    var ts = qs(830),
      Gs = qs(5334),
      Zs = qs(450),
      Us = qs(2103);
    const Qs = {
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
    class Ws extends Ps.e {
      constructor(ss) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Qs[ss], Ys.appBridge.on("ads.bannerStatus", (ss => {
          let {
            placementId: Ms,
            shown: qs,
            error: Ps
          } = ss;
          const as = !this.bannerFirstResponseSeen.has(Ms);
          this.bannerFirstResponseSeen.add(Ms), as ? ((0, Us.j)(qs), qs ? console.log(`AD ${Ms}: AdMob banner loaded`) : console.warn(`AD ${Ms}: AdMob banner failed to load: ${Ps}`)) : qs || console.warn(`AD ${Ms}: AdMob banner refresh failed: ${Ps}`)
        }))
      }
      static async setup() {
        const ss = "mobileIos" === ts.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ss}`), new Ws(ss)
      }
      muteGameDuring(ss) {
        return this.fullScreenAdsInFlight++, as.d.set({
          soundOnFromAd: !1
        }), ss.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && as.d.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(ss, Ms) {
        const qs = this.adUnitIds.rewarded,
          Ps = Ys.appBridge.request("ads.showRewarded", {
            placementId: qs
          });
        is("rewarded", "ads.showRewarded", Ps, this.muteGameDuring(Ps).then((qs => {
          let {
            rewarded: Ps
          } = qs;
          Ps ? ss() : Ms()
        }), (ss => {
          console.warn(`AD ${qs}: AdMob rewarded failed:`, ss), Ms()
        })), (ss => {
          let {
            rewarded: Ms
          } = ss;
          return Ms ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ss, Ms) {
        const qs = this.adUnitIds.interstitial,
          Ps = Ys.appBridge.request("ads.showInterstitial", {
            placementId: qs
          });
        is(Ms, "ads.showInterstitial", Ps, this.muteGameDuring(Ps).then((() => {
          ss()
        }), (Ms => {
          console.warn(`AD ${qs}: AdMob interstitial failed:`, Ms), ss()
        })), (ss => {
          let {
            shown: Ms
          } = ss;
          return Ms ? "shown" : "not_shown"
        }))
      }
      renderBanner(ss) {
        const Ms = (0, Gs.b)(ss),
          qs = this.adUnitIds.banners[Ms];
        if (void 0 === qs) return;
        const Ps = document.getElementById(ss.divId);
        if (!Ps) return void console.warn(`AD ${Ms}: AdMob renderBanner called but div ${ss.divId} is not in DOM`);
        const as = Ps.getBoundingClientRect(),
          bs = window.innerWidth,
          gs = window.innerHeight;
        if (0 === bs || 0 === gs) return void console.warn(`AD ${Ms}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const vs = {
          x1: Zs.e.clamp(as.left / bs * 100, 0, 100),
          y1: Zs.e.clamp(as.top / gs * 100, 0, 100),
          x2: Zs.e.clamp(as.right / bs * 100, 0, 100),
          y2: Zs.e.clamp(as.bottom / gs * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Ms, qs), console.log(`AD ${Ms}: AdMob renderBanner placementId=${qs} box=`, vs), (0, Us.g)("site_sdk"), Ys.appBridge.emit("ads.showBanner", {
          placementId: qs,
          ...vs
        })
      }
      clearBanner(ss) {
        const Ms = (0, Gs.b)(ss),
          qs = this.bannerPlacementByBloxdId.get(Ms);
        void 0 !== qs && (this.bannerPlacementByBloxdId.delete(Ms), this.bannerFirstResponseSeen.delete(qs), console.log(`AD ${Ms}: AdMob clearBanner placementId=${qs}`), Ys.appBridge.emit("ads.hideBanner", {
          placementId: qs
        }))
      }
      canShowBloxdAd(ss) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);