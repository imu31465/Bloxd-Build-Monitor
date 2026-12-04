export const id = 171;
export const ids = [171];
export const modules = {
  8509: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      AdMobSdkAdaptor: () => Rs
    });
    var fs = xs(1613),
      Bs = xs(16),
      Gs = xs(2037),
      Ys = xs(2076),
      Xs = xs(849),
      rs = xs(1816),
      Es = xs(1826),
      qs = xs(1820);

    function Ns(ss, ds, xs) {
      try {
        (0, Es.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ss,
          durationMs: (0, qs.b)(ds, Xs._),
          ...void 0 !== xs && {
            elementValue: xs
          },
          ...(0, rs.c)()
        })
      } catch (fs) {
        console.error("App ad milestones failed:", fs)
      }
    }
    const Ks = new Set(["busy", "unsupported", "notInApp"]);
    const ws = [];
    let Ls = !1;

    function Vs(ss) {
      const ds = ws.find((ds => ds.requestName === ss));
      void 0 === ds || ds.opened || (ds.opened = !0, Ns("app_ad_opened", performance.now() - ds.requestedAtMs))
    }

    function Fs(ss, ds, xs, fs, Bs) {
      const Xs = performance.now();
      queueMicrotask((() => {
        ! function(ss, ds, xs, fs, Bs, Xs) {
          Ns("app_ad_requested", xs, ss), Ls || (Ls = !0, (0, Gs.observeAppRequestProgress)(Vs));
          const rs = {
            requestName: ds,
            requestedAtMs: xs,
            opened: !1
          };
          ws.push(rs);
          let Es = !1;
          const qs = () => {
            !Es && document.hidden && (Es = !0, Ns("app_ad_hidden_proxy", performance.now() - xs))
          };
          document.addEventListener("visibilitychange", qs);
          let Fs = "error";
          fs.then((ss => {
            Fs = Xs(ss), is(rs, qs)
          }), (ss => {
            Fs = function(ss) {
              return ss instanceof Ys.b ? "timeout" === ss.code ? "timeout" : Ks.has(ss.code) ? "refused" : "error" : "error"
            }(ss), is(rs, qs)
          })), Bs.finally((() => {
            Ns("app_ad_closed", performance.now() - xs, Fs)
          }))
        }(ss, ds, Xs, xs, fs, Bs)
      }))
    }

    function is(ss, ds) {
      document.removeEventListener("visibilitychange", ds), ws.splice(ws.indexOf(ss), 1)
    }
    var Os = xs(803),
      ps = xs(5372),
      us = xs(456),
      gs = xs(2092);
    const es = {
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
    class Rs extends fs.c {
      constructor(ss) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = es[ss], Gs.appBridge.on("ads.bannerStatus", (ss => {
          let {
            placementId: ds,
            shown: xs,
            error: fs
          } = ss;
          const Bs = !this.bannerFirstResponseSeen.has(ds);
          this.bannerFirstResponseSeen.add(ds), Bs ? ((0, gs.o)(xs), xs ? console.log(`AD ${ds}: AdMob banner loaded`) : console.warn(`AD ${ds}: AdMob banner failed to load: ${fs}`)) : xs || console.warn(`AD ${ds}: AdMob banner refresh failed: ${fs}`)
        }))
      }
      static async setup() {
        const ss = "mobileIos" === Os.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ss}`), new Rs(ss)
      }
      muteGameDuring(ss) {
        return this.fullScreenAdsInFlight++, Bs.c.set({
          soundOnFromAd: !1
        }), ss.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && Bs.c.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(ss, ds) {
        const xs = this.adUnitIds.rewarded,
          fs = Gs.appBridge.request("ads.showRewarded", {
            placementId: xs
          });
        Fs("rewarded", "ads.showRewarded", fs, this.muteGameDuring(fs).then((xs => {
          let {
            rewarded: fs
          } = xs;
          fs ? ss() : ds()
        }), (ss => {
          console.warn(`AD ${xs}: AdMob rewarded failed:`, ss), ds()
        })), (ss => {
          let {
            rewarded: ds
          } = ss;
          return ds ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ss, ds) {
        const xs = this.adUnitIds.interstitial,
          fs = Gs.appBridge.request("ads.showInterstitial", {
            placementId: xs
          });
        Fs(ds, "ads.showInterstitial", fs, this.muteGameDuring(fs).then((() => {
          ss()
        }), (ds => {
          console.warn(`AD ${xs}: AdMob interstitial failed:`, ds), ss()
        })), (ss => {
          let {
            shown: ds
          } = ss;
          return ds ? "shown" : "not_shown"
        }))
      }
      renderBanner(ss) {
        const ds = (0, ps.e)(ss),
          xs = this.adUnitIds.banners[ds];
        if (void 0 === xs) return;
        const fs = document.getElementById(ss.divId);
        if (!fs) return void console.warn(`AD ${ds}: AdMob renderBanner called but div ${ss.divId} is not in DOM`);
        const Bs = fs.getBoundingClientRect(),
          Ys = window.innerWidth,
          Xs = window.innerHeight;
        if (0 === Ys || 0 === Xs) return void console.warn(`AD ${ds}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const rs = {
          x1: us.e.clamp(Bs.left / Ys * 100, 0, 100),
          y1: us.e.clamp(Bs.top / Xs * 100, 0, 100),
          x2: us.e.clamp(Bs.right / Ys * 100, 0, 100),
          y2: us.e.clamp(Bs.bottom / Xs * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(ds, xs), console.log(`AD ${ds}: AdMob renderBanner placementId=${xs} box=`, rs), (0, gs.l)("site_sdk"), Gs.appBridge.emit("ads.showBanner", {
          placementId: xs,
          ...rs
        })
      }
      clearBanner(ss) {
        const ds = (0, ps.e)(ss),
          xs = this.bannerPlacementByBloxdId.get(ds);
        void 0 !== xs && (this.bannerPlacementByBloxdId.delete(ds), this.bannerFirstResponseSeen.delete(xs), console.log(`AD ${ds}: AdMob clearBanner placementId=${xs}`), Gs.appBridge.emit("ads.hideBanner", {
          placementId: xs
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