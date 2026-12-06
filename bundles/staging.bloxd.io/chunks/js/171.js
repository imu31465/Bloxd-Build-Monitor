export const id = 171;
export const ids = [171];
export const modules = {
  8664: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      AdMobSdkAdaptor: () => ns
    });
    var ks = ts(1614),
      os = ts(12),
      Es = ts(2030),
      Ps = ts(2057),
      Os = ts(818),
      zs = ts(1808),
      hs = ts(1815),
      ps = ts(1813);

    function xs(ss, Cs, ts) {
      try {
        (0, hs.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ss,
          durationMs: (0, ps.b)(Cs, Os.Z),
          ...void 0 !== ts && {
            elementValue: ts
          },
          ...(0, zs.d)()
        })
      } catch (ks) {
        console.error("App ad milestones failed:", ks)
      }
    }
    const Ds = new Set(["busy", "unsupported", "notInApp"]);
    const qs = [];
    let fs = !1;

    function Hs(ss) {
      const Cs = qs.find((Cs => Cs.requestName === ss));
      void 0 === Cs || Cs.opened || (Cs.opened = !0, xs("app_ad_opened", performance.now() - Cs.requestedAtMs))
    }

    function Ts(ss, Cs, ts, ks, os) {
      const Os = performance.now();
      queueMicrotask((() => {
        ! function(ss, Cs, ts, ks, os, Os) {
          xs("app_ad_requested", ts, ss), fs || (fs = !0, (0, Es.observeAppRequestProgress)(Hs));
          const zs = {
            requestName: Cs,
            requestedAtMs: ts,
            opened: !1
          };
          qs.push(zs);
          let hs = !1;
          const ps = () => {
            !hs && document.hidden && (hs = !0, xs("app_ad_hidden_proxy", performance.now() - ts))
          };
          document.addEventListener("visibilitychange", ps);
          let Ts = "error";
          ks.then((ss => {
            Ts = Os(ss), Ms(zs, ps)
          }), (ss => {
            Ts = function(ss) {
              return ss instanceof Ps.e ? "timeout" === ss.code ? "timeout" : Ds.has(ss.code) ? "refused" : "error" : "error"
            }(ss), Ms(zs, ps)
          })), os.finally((() => {
            xs("app_ad_closed", performance.now() - ts, Ts)
          }))
        }(ss, Cs, Os, ts, ks, os)
      }))
    }

    function Ms(ss, Cs) {
      document.removeEventListener("visibilitychange", Cs), qs.splice(qs.indexOf(ss), 1)
    }
    var ws = ts(763),
      Xs = ts(5424),
      As = ts(404),
      Ss = ts(2073);
    const us = {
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
    class ns extends ks.e {
      constructor(ss) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = us[ss], Es.appBridge.on("ads.bannerStatus", (ss => {
          let {
            placementId: Cs,
            shown: ts,
            error: ks
          } = ss;
          const os = !this.bannerFirstResponseSeen.has(Cs);
          this.bannerFirstResponseSeen.add(Cs), os ? ((0, Ss.j)(ts), ts ? console.log(`AD ${Cs}: AdMob banner loaded`) : console.warn(`AD ${Cs}: AdMob banner failed to load: ${ks}`)) : ts || console.warn(`AD ${Cs}: AdMob banner refresh failed: ${ks}`)
        }))
      }
      static async setup() {
        const ss = "mobileIos" === ws.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ss}`), new ns(ss)
      }
      muteGameDuring(ss) {
        return this.fullScreenAdsInFlight++, os.c.set({
          soundOnFromAd: !1
        }), ss.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && os.c.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(ss, Cs) {
        const ts = this.adUnitIds.rewarded,
          ks = Es.appBridge.request("ads.showRewarded", {
            placementId: ts
          });
        Ts("rewarded", "ads.showRewarded", ks, this.muteGameDuring(ks).then((ts => {
          let {
            rewarded: ks
          } = ts;
          ks ? ss() : Cs()
        }), (ss => {
          console.warn(`AD ${ts}: AdMob rewarded failed:`, ss), Cs()
        })), (ss => {
          let {
            rewarded: Cs
          } = ss;
          return Cs ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ss, Cs) {
        const ts = this.adUnitIds.interstitial,
          ks = Es.appBridge.request("ads.showInterstitial", {
            placementId: ts
          });
        Ts(Cs, "ads.showInterstitial", ks, this.muteGameDuring(ks).then((() => {
          ss()
        }), (Cs => {
          console.warn(`AD ${ts}: AdMob interstitial failed:`, Cs), ss()
        })), (ss => {
          let {
            shown: Cs
          } = ss;
          return Cs ? "shown" : "not_shown"
        }))
      }
      renderBanner(ss) {
        const Cs = (0, Xs.b)(ss),
          ts = this.adUnitIds.banners[Cs];
        if (void 0 === ts) return;
        const ks = document.getElementById(ss.divId);
        if (!ks) return void console.warn(`AD ${Cs}: AdMob renderBanner called but div ${ss.divId} is not in DOM`);
        const os = ks.getBoundingClientRect(),
          Ps = window.innerWidth,
          Os = window.innerHeight;
        if (0 === Ps || 0 === Os) return void console.warn(`AD ${Cs}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const zs = {
          x1: As.d.clamp(os.left / Ps * 100, 0, 100),
          y1: As.d.clamp(os.top / Os * 100, 0, 100),
          x2: As.d.clamp(os.right / Ps * 100, 0, 100),
          y2: As.d.clamp(os.bottom / Os * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Cs, ts), console.log(`AD ${Cs}: AdMob renderBanner placementId=${ts} box=`, zs), (0, Ss.g)("site_sdk"), Es.appBridge.emit("ads.showBanner", {
          placementId: ts,
          ...zs
        })
      }
      clearBanner(ss) {
        const Cs = (0, Xs.b)(ss),
          ts = this.bannerPlacementByBloxdId.get(Cs);
        void 0 !== ts && (this.bannerPlacementByBloxdId.delete(Cs), this.bannerFirstResponseSeen.delete(ts), console.log(`AD ${Cs}: AdMob clearBanner placementId=${ts}`), Es.appBridge.emit("ads.hideBanner", {
          placementId: ts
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