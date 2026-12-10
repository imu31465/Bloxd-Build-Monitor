export const id = 186;
export const ids = [186];
export const modules = {
  8982: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      AdMobSdkAdaptor: () => Fr
    });
    var mr = or(1579),
      xr = or(20),
      Vr = or(6430),
      Zr = or(2031),
      dr = or(2058),
      Rr = or(852),
      gr = or(1778),
      Xr = or(1787),
      nr = or(1780);

    function Sr(rr, Wr, or) {
      try {
        (0, Xr.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: rr,
          durationMs: (0, nr.b)(Wr, Rr.T),
          ...void 0 !== or && {
            elementValue: or
          },
          ...(0, gr.b)()
        })
      } catch (mr) {
        console.error("App ad milestones failed:", mr)
      }
    }
    const Er = new Set(["busy", "unsupported", "notInApp"]);
    const Br = [];
    let Nr = !1;

    function Ur(rr) {
      const Wr = Br.find((Wr => Wr.requestName === rr));
      void 0 === Wr || Wr.opened || (Wr.opened = !0, Sr("app_ad_opened", performance.now() - Wr.requestedAtMs))
    }

    function zr(rr, Wr, or, mr, xr) {
      const Vr = performance.now();
      queueMicrotask((() => {
        ! function(rr, Wr, or, mr, xr, Vr) {
          Sr("app_ad_requested", or, rr), Nr || (Nr = !0, (0, Zr.observeAppRequestProgress)(Ur));
          const Rr = {
            requestName: Wr,
            requestedAtMs: or,
            opened: !1
          };
          Br.push(Rr);
          let gr = !1;
          const Xr = () => {
            !gr && document.hidden && (gr = !0, Sr("app_ad_hidden_proxy", performance.now() - or))
          };
          document.addEventListener("visibilitychange", Xr);
          let nr = "error";
          mr.then((rr => {
            nr = Vr(rr), Dr(Rr, Xr)
          }), (rr => {
            nr = function(rr) {
              return rr instanceof dr.e ? "timeout" === rr.code ? "timeout" : Er.has(rr.code) ? "refused" : "error" : "error"
            }(rr), Dr(Rr, Xr)
          })), xr.finally((() => {
            Sr("app_ad_closed", performance.now() - or, nr)
          }))
        }(rr, Wr, Vr, or, mr, xr)
      }))
    }

    function Dr(rr, Wr) {
      document.removeEventListener("visibilitychange", Wr), Br.splice(Br.indexOf(rr), 1)
    }
    var pr = or(773),
      Kr = or(5824),
      Lr = or(423),
      lr = or(2074);
    const Qr = {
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
    class Fr extends mr.c {
      constructor(rr) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Qr[rr], Zr.appBridge.on("ads.bannerStatus", (rr => {
          let {
            placementId: Wr,
            shown: or,
            error: mr
          } = rr;
          const xr = !this.bannerFirstResponseSeen.has(Wr);
          this.bannerFirstResponseSeen.add(Wr), xr ? ((0, lr.n)(or), or ? console.log(`AD ${Wr}: AdMob banner loaded`) : console.warn(`AD ${Wr}: AdMob banner failed to load: ${mr}`)) : or || console.warn(`AD ${Wr}: AdMob banner refresh failed: ${mr}`)
        }))
      }
      static async setup() {
        const rr = "mobileIos" === pr.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${rr}`), new Fr(rr)
      }
      muteGameDuring(rr) {
        return this.fullScreenAdsInFlight++, xr.d.set({
          soundOnFromAd: !1
        }), rr.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (xr.d.set({
            soundOnFromAd: !0
          }), Vr.c.recoverAudio())
        }))
      }
      playRewarded(rr, Wr) {
        const or = this.adUnitIds.rewarded,
          mr = Zr.appBridge.request("ads.showRewarded", {
            placementId: or
          });
        zr("rewarded", "ads.showRewarded", mr, this.muteGameDuring(mr).then((or => {
          let {
            rewarded: mr
          } = or;
          mr ? rr() : Wr()
        }), (rr => {
          console.warn(`AD ${or}: AdMob rewarded failed:`, rr), Wr()
        })), (rr => {
          let {
            rewarded: Wr
          } = rr;
          return Wr ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(rr, Wr) {
        const or = this.adUnitIds.interstitial,
          mr = Zr.appBridge.request("ads.showInterstitial", {
            placementId: or
          });
        zr(Wr, "ads.showInterstitial", mr, this.muteGameDuring(mr).then((() => {
          rr()
        }), (Wr => {
          console.warn(`AD ${or}: AdMob interstitial failed:`, Wr), rr()
        })), (rr => {
          let {
            shown: Wr
          } = rr;
          return Wr ? "shown" : "not_shown"
        }))
      }
      renderBanner(rr) {
        const Wr = (0, Kr.c)(rr),
          or = this.adUnitIds.banners[Wr];
        if (void 0 === or) return;
        const mr = document.getElementById(rr.divId);
        if (!mr) return void console.warn(`AD ${Wr}: AdMob renderBanner called but div ${rr.divId} is not in DOM`);
        const xr = mr.getBoundingClientRect(),
          Vr = window.innerWidth,
          dr = window.innerHeight;
        if (0 === Vr || 0 === dr) return void console.warn(`AD ${Wr}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const Rr = {
          x1: Lr.c.clamp(xr.left / Vr * 100, 0, 100),
          y1: Lr.c.clamp(xr.top / dr * 100, 0, 100),
          x2: Lr.c.clamp(xr.right / Vr * 100, 0, 100),
          y2: Lr.c.clamp(xr.bottom / dr * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Wr, or), console.log(`AD ${Wr}: AdMob renderBanner placementId=${or} box=`, Rr), (0, lr.k)("site_sdk"), Zr.appBridge.emit("ads.showBanner", {
          placementId: or,
          ...Rr
        })
      }
      clearBanner(rr) {
        const Wr = (0, Kr.c)(rr),
          or = this.bannerPlacementByBloxdId.get(Wr);
        void 0 !== or && (this.bannerPlacementByBloxdId.delete(Wr), this.bannerFirstResponseSeen.delete(or), console.log(`AD ${Wr}: AdMob clearBanner placementId=${or}`), Zr.appBridge.emit("ads.hideBanner", {
          placementId: or
        }))
      }
      canShowBloxdAd(rr) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);