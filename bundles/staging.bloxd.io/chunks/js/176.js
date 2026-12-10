export const id = 176;
export const ids = [176];
export const modules = {
  8989: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      AdMobSdkAdaptor: () => ys
    });
    var us = Gs(1586),
      ns = Gs(22),
      cs = Gs(6517),
      Es = Gs(2045),
      Ks = Gs(2066),
      bs = Gs(824),
      os = Gs(1784),
      Zs = Gs(1795),
      Us = Gs(1789);

    function Ps(ss, ws, Gs) {
      try {
        (0, Zs.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ss,
          durationMs: (0, Us.e)(ws, bs.S),
          ...void 0 !== Gs && {
            elementValue: Gs
          },
          ...(0, os.d)()
        })
      } catch (us) {
        console.error("App ad milestones failed:", us)
      }
    }
    const xs = new Set(["busy", "unsupported", "notInApp"]);
    const qs = [];
    let ks = !1;

    function Qs(ss) {
      const ws = qs.find((ws => ws.requestName === ss));
      void 0 === ws || ws.opened || (ws.opened = !0, Ps("app_ad_opened", performance.now() - ws.requestedAtMs))
    }

    function Ms(ss, ws, Gs, us, ns) {
      const cs = performance.now();
      queueMicrotask((() => {
        ! function(ss, ws, Gs, us, ns, cs) {
          Ps("app_ad_requested", Gs, ss), ks || (ks = !0, (0, Es.observeAppRequestProgress)(Qs));
          const bs = {
            requestName: ws,
            requestedAtMs: Gs,
            opened: !1
          };
          qs.push(bs);
          let os = !1;
          const Zs = () => {
            !os && document.hidden && (os = !0, Ps("app_ad_hidden_proxy", performance.now() - Gs))
          };
          document.addEventListener("visibilitychange", Zs);
          let Us = "error";
          us.then((ss => {
            Us = cs(ss), ls(bs, Zs)
          }), (ss => {
            Us = function(ss) {
              return ss instanceof Ks.e ? "timeout" === ss.code ? "timeout" : xs.has(ss.code) ? "refused" : "error" : "error"
            }(ss), ls(bs, Zs)
          })), ns.finally((() => {
            Ps("app_ad_closed", performance.now() - Gs, Us)
          }))
        }(ss, ws, cs, Gs, us, ns)
      }))
    }

    function ls(ss, ws) {
      document.removeEventListener("visibilitychange", ws), qs.splice(qs.indexOf(ss), 1)
    }
    var Cs = Gs(763),
      ms = Gs(5838),
      gs = Gs(418),
      rs = Gs(2080);
    const Ds = {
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
    class ys extends us.e {
      constructor(ss) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Ds[ss], Es.appBridge.on("ads.bannerStatus", (ss => {
          let {
            placementId: ws,
            shown: Gs,
            error: us
          } = ss;
          const ns = !this.bannerFirstResponseSeen.has(ws);
          this.bannerFirstResponseSeen.add(ws), ns ? ((0, rs.n)(Gs), Gs ? console.log(`AD ${ws}: AdMob banner loaded`) : console.warn(`AD ${ws}: AdMob banner failed to load: ${us}`)) : Gs || console.warn(`AD ${ws}: AdMob banner refresh failed: ${us}`)
        }))
      }
      static async setup() {
        const ss = "mobileIos" === Cs.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ss}`), new ys(ss)
      }
      muteGameDuring(ss) {
        return this.fullScreenAdsInFlight++, ns.e.set({
          soundOnFromAd: !1
        }), ss.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (ns.e.set({
            soundOnFromAd: !0
          }), cs.b.recoverAudio())
        }))
      }
      playRewarded(ss, ws) {
        const Gs = this.adUnitIds.rewarded,
          us = Es.appBridge.request("ads.showRewarded", {
            placementId: Gs
          });
        Ms("rewarded", "ads.showRewarded", us, this.muteGameDuring(us).then((Gs => {
          let {
            rewarded: us
          } = Gs;
          us ? ss() : ws()
        }), (ss => {
          console.warn(`AD ${Gs}: AdMob rewarded failed:`, ss), ws()
        })), (ss => {
          let {
            rewarded: ws
          } = ss;
          return ws ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ss, ws) {
        const Gs = this.adUnitIds.interstitial,
          us = Es.appBridge.request("ads.showInterstitial", {
            placementId: Gs
          });
        Ms(ws, "ads.showInterstitial", us, this.muteGameDuring(us).then((() => {
          ss()
        }), (ws => {
          console.warn(`AD ${Gs}: AdMob interstitial failed:`, ws), ss()
        })), (ss => {
          let {
            shown: ws
          } = ss;
          return ws ? "shown" : "not_shown"
        }))
      }
      renderBanner(ss) {
        const ws = (0, ms.d)(ss),
          Gs = this.adUnitIds.banners[ws];
        if (void 0 === Gs) return;
        const us = document.getElementById(ss.divId);
        if (!us) return void console.warn(`AD ${ws}: AdMob renderBanner called but div ${ss.divId} is not in DOM`);
        const ns = us.getBoundingClientRect(),
          cs = window.innerWidth,
          Ks = window.innerHeight;
        if (0 === cs || 0 === Ks) return void console.warn(`AD ${ws}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const bs = {
          x1: gs.b.clamp(ns.left / cs * 100, 0, 100),
          y1: gs.b.clamp(ns.top / Ks * 100, 0, 100),
          x2: gs.b.clamp(ns.right / cs * 100, 0, 100),
          y2: gs.b.clamp(ns.bottom / Ks * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(ws, Gs), console.log(`AD ${ws}: AdMob renderBanner placementId=${Gs} box=`, bs), (0, rs.m)("site_sdk"), Es.appBridge.emit("ads.showBanner", {
          placementId: Gs,
          ...bs
        })
      }
      clearBanner(ss) {
        const ws = (0, ms.d)(ss),
          Gs = this.bannerPlacementByBloxdId.get(ws);
        void 0 !== Gs && (this.bannerPlacementByBloxdId.delete(ws), this.bannerFirstResponseSeen.delete(Gs), console.log(`AD ${ws}: AdMob clearBanner placementId=${Gs}`), Es.appBridge.emit("ads.hideBanner", {
          placementId: Gs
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