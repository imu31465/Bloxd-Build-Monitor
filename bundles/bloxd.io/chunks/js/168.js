export const id = 168;
export const ids = [168];
export const modules = {
  7909: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      AdMobSdkAdaptor: () => Cs
    });
    var Ts = fs(1459),
      ws = fs(20),
      Ds = fs(1854),
      Ks = fs(1887),
      ls = fs(179),
      Fs = fs(1639),
      vs = fs(1650),
      Us = fs(1644);

    function Hs(ss, Qs, fs) {
      try {
        (0, vs.m)({
          type: "milestone",
          milestone: ss,
          durationMs: (0, Us.b)(Qs, ls.ab),
          ...void 0 !== fs && {
            elementValue: fs
          },
          ...(0, Fs.e)()
        })
      } catch (Ts) {
        console.error("App ad milestones failed:", Ts)
      }
    }
    const as = new Set(["busy", "unsupported", "notInApp"]);
    const Bs = [];
    let Os = !1;

    function As(ss) {
      const Qs = Bs.find((Qs => Qs.requestName === ss));
      void 0 === Qs || Qs.opened || (Qs.opened = !0, Hs("app_ad_opened", performance.now() - Qs.requestedAtMs))
    }

    function Ms(ss, Qs, fs, Ts, ws) {
      const ls = performance.now();
      queueMicrotask((() => {
        ! function(ss, Qs, fs, Ts, ws, ls) {
          Hs("app_ad_requested", fs, ss), Os || (Os = !0, (0, Ds.h)(As));
          const Fs = {
            requestName: Qs,
            requestedAtMs: fs,
            opened: !1
          };
          Bs.push(Fs);
          let vs = !1;
          const Us = () => {
            !vs && document.hidden && (vs = !0, Hs("app_ad_hidden_proxy", performance.now() - fs))
          };
          document.addEventListener("visibilitychange", Us);
          let Ms = "error";
          Ts.then((ss => {
            Ms = ls(ss), ys(Fs, Us)
          }), (ss => {
            Ms = function(ss) {
              return ss instanceof Ks.e ? "timeout" === ss.code ? "timeout" : as.has(ss.code) ? "refused" : "error" : "error"
            }(ss), ys(Fs, Us)
          })), ws.finally((() => {
            Hs("app_ad_closed", performance.now() - fs, Ms)
          }))
        }(ss, Qs, ls, fs, Ts, ws)
      }))
    }

    function ys(ss, Qs) {
      document.removeEventListener("visibilitychange", Qs), Bs.splice(Bs.indexOf(ss), 1)
    }
    var es = fs(128),
      ns = fs(5015),
      Ns = fs(351),
      cs = fs(1906);
    const Gs = {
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
    class Cs extends Ts.b {
      constructor(ss) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Gs[ss], Ds.e.on("ads.bannerStatus", (ss => {
          let {
            placementId: Qs,
            shown: fs,
            error: Ts
          } = ss;
          const ws = !this.bannerFirstResponseSeen.has(Qs);
          this.bannerFirstResponseSeen.add(Qs), ws ? ((0, cs.o)(fs), fs ? console.log(`AD ${Qs}: AdMob banner loaded`) : console.warn(`AD ${Qs}: AdMob banner failed to load: ${Ts}`)) : fs || console.warn(`AD ${Qs}: AdMob banner refresh failed: ${Ts}`)
        }))
      }
      static async setup() {
        const ss = "mobileIos" === es.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ss}`), new Cs(ss)
      }
      muteGameDuring(ss) {
        return this.fullScreenAdsInFlight++, ws.d.set({
          soundOnFromAd: !1
        }), ss.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && ws.d.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(ss, Qs) {
        const fs = this.adUnitIds.rewarded,
          Ts = Ds.e.request("ads.showRewarded", {
            placementId: fs
          });
        Ms("rewarded", "ads.showRewarded", Ts, this.muteGameDuring(Ts).then((fs => {
          let {
            rewarded: Ts
          } = fs;
          Ts ? ss() : Qs()
        }), (ss => {
          console.warn(`AD ${fs}: AdMob rewarded failed:`, ss), Qs()
        })), (ss => {
          let {
            rewarded: Qs
          } = ss;
          return Qs ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ss, Qs) {
        const fs = this.adUnitIds.interstitial,
          Ts = Ds.e.request("ads.showInterstitial", {
            placementId: fs
          });
        Ms(Qs, "ads.showInterstitial", Ts, this.muteGameDuring(Ts).then((() => {
          ss()
        }), (Qs => {
          console.warn(`AD ${fs}: AdMob interstitial failed:`, Qs), ss()
        })), (ss => {
          let {
            shown: Qs
          } = ss;
          return Qs ? "shown" : "not_shown"
        }))
      }
      renderBanner(ss) {
        const Qs = (0, ns.c)(ss),
          fs = this.adUnitIds.banners[Qs];
        if (void 0 === fs) return;
        const Ts = document.getElementById(ss.divId);
        if (!Ts) return void console.warn(`AD ${Qs}: AdMob renderBanner called but div ${ss.divId} is not in DOM`);
        const ws = Ts.getBoundingClientRect(),
          Ks = window.innerWidth,
          ls = window.innerHeight;
        if (0 === Ks || 0 === ls) return void console.warn(`AD ${Qs}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const Fs = {
          x1: Ns.b.clamp(ws.left / Ks * 100, 0, 100),
          y1: Ns.b.clamp(ws.top / ls * 100, 0, 100),
          x2: Ns.b.clamp(ws.right / Ks * 100, 0, 100),
          y2: Ns.b.clamp(ws.bottom / ls * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Qs, fs), console.log(`AD ${Qs}: AdMob renderBanner placementId=${fs} box=`, Fs), (0, cs.k)("site_sdk"), Ds.e.emit("ads.showBanner", {
          placementId: fs,
          ...Fs
        })
      }
      clearBanner(ss) {
        const Qs = (0, ns.c)(ss),
          fs = this.bannerPlacementByBloxdId.get(Qs);
        void 0 !== fs && (this.bannerPlacementByBloxdId.delete(Qs), this.bannerFirstResponseSeen.delete(fs), console.log(`AD ${Qs}: AdMob clearBanner placementId=${fs}`), Ds.e.emit("ads.hideBanner", {
          placementId: fs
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