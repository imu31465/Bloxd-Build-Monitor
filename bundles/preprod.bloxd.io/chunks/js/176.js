export const id = 176;
export const ids = [176];
export const modules = {
  8768: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      AdMobSdkAdaptor: () => Pb
    });
    var Yb = Qb(1669),
      Vb = Qb(23),
      Hb = Qb(6271),
      Sb = Qb(2113),
      rb = Qb(2151),
      fb = Qb(885),
      mb = Qb(1854),
      Ab = Qb(1862),
      Fb = Qb(1858);

    function wb(bb, Lb, Qb) {
      try {
        (0, Ab.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: bb,
          durationMs: (0, Fb.b)(Lb, fb.R),
          ...void 0 !== Qb && {
            elementValue: Qb
          },
          ...(0, mb.d)()
        })
      } catch (Yb) {
        console.error("App ad milestones failed:", Yb)
      }
    }
    const Xb = new Set(["busy", "unsupported", "notInApp"]);
    const Gb = [];
    let Tb = !1;

    function kb(bb) {
      const Lb = Gb.find((Lb => Lb.requestName === bb));
      void 0 === Lb || Lb.opened || (Lb.opened = !0, wb("app_ad_opened", performance.now() - Lb.requestedAtMs))
    }

    function ib(bb, Lb, Qb, Yb, Vb) {
      const Hb = performance.now();
      queueMicrotask((() => {
        ! function(bb, Lb, Qb, Yb, Vb, Hb) {
          wb("app_ad_requested", Qb, bb), Tb || (Tb = !0, (0, Sb.observeAppRequestProgress)(kb));
          const fb = {
            requestName: Lb,
            requestedAtMs: Qb,
            opened: !1
          };
          Gb.push(fb);
          let mb = !1;
          const Ab = () => {
            !mb && document.hidden && (mb = !0, wb("app_ad_hidden_proxy", performance.now() - Qb))
          };
          document.addEventListener("visibilitychange", Ab);
          let Fb = "error";
          Yb.then((bb => {
            Fb = Hb(bb), ab(fb, Ab)
          }), (bb => {
            Fb = function(bb) {
              return bb instanceof rb.b ? "timeout" === bb.code ? "timeout" : Xb.has(bb.code) ? "refused" : "error" : "error"
            }(bb), ab(fb, Ab)
          })), Vb.finally((() => {
            wb("app_ad_closed", performance.now() - Qb, Fb)
          }))
        }(bb, Lb, Hb, Qb, Yb, Vb)
      }))
    }

    function ab(bb, Lb) {
      document.removeEventListener("visibilitychange", Lb), Gb.splice(Gb.indexOf(bb), 1)
    }
    var lb = Qb(810),
      Nb = Qb(5567),
      sb = Qb(445),
      xb = Qb(2163);
    const zb = {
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
    class Pb extends Yb.e {
      constructor(bb) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = zb[bb], Sb.appBridge.on("ads.bannerStatus", (bb => {
          let {
            placementId: Lb,
            shown: Qb,
            error: Yb
          } = bb;
          const Vb = !this.bannerFirstResponseSeen.has(Lb);
          this.bannerFirstResponseSeen.add(Lb), Vb ? ((0, xb.k)(Qb), Qb ? console.log(`AD ${Lb}: AdMob banner loaded`) : console.warn(`AD ${Lb}: AdMob banner failed to load: ${Yb}`)) : Qb || console.warn(`AD ${Lb}: AdMob banner refresh failed: ${Yb}`)
        }))
      }
      static async setup() {
        const bb = "mobileIos" === lb.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${bb}`), new Pb(bb)
      }
      muteGameDuring(bb) {
        return this.fullScreenAdsInFlight++, Vb.c.set({
          soundOnFromAd: !1
        }), bb.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Vb.c.set({
            soundOnFromAd: !0
          }), Hb.c.recoverAudio())
        }))
      }
      playRewarded(bb, Lb) {
        const Qb = this.adUnitIds.rewarded,
          Yb = Sb.appBridge.request("ads.showRewarded", {
            placementId: Qb
          });
        ib("rewarded", "ads.showRewarded", Yb, this.muteGameDuring(Yb).then((Qb => {
          let {
            rewarded: Yb
          } = Qb;
          Yb ? bb() : Lb()
        }), (bb => {
          console.warn(`AD ${Qb}: AdMob rewarded failed:`, bb), Lb()
        })), (bb => {
          let {
            rewarded: Lb
          } = bb;
          return Lb ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(bb, Lb) {
        const Qb = this.adUnitIds.interstitial,
          Yb = Sb.appBridge.request("ads.showInterstitial", {
            placementId: Qb
          });
        ib(Lb, "ads.showInterstitial", Yb, this.muteGameDuring(Yb).then((() => {
          bb()
        }), (Lb => {
          console.warn(`AD ${Qb}: AdMob interstitial failed:`, Lb), bb()
        })), (bb => {
          let {
            shown: Lb
          } = bb;
          return Lb ? "shown" : "not_shown"
        }))
      }
      renderBanner(bb) {
        const Lb = (0, Nb.c)(bb),
          Qb = this.adUnitIds.banners[Lb];
        if (void 0 === Qb) return;
        const Yb = document.getElementById(bb.divId);
        if (!Yb) return void console.warn(`AD ${Lb}: AdMob renderBanner called but div ${bb.divId} is not in DOM`);
        const Vb = Yb.getBoundingClientRect(),
          Hb = window.innerWidth,
          rb = window.innerHeight;
        if (0 === Hb || 0 === rb) return void console.warn(`AD ${Lb}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const fb = {
          x1: sb.b.clamp(Vb.left / Hb * 100, 0, 100),
          y1: sb.b.clamp(Vb.top / rb * 100, 0, 100),
          x2: sb.b.clamp(Vb.right / Hb * 100, 0, 100),
          y2: sb.b.clamp(Vb.bottom / rb * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Lb, Qb), console.log(`AD ${Lb}: AdMob renderBanner placementId=${Qb} box=`, fb), (0, xb.i)("site_sdk"), Sb.appBridge.emit("ads.showBanner", {
          placementId: Qb,
          ...fb
        })
      }
      clearBanner(bb) {
        const Lb = (0, Nb.c)(bb),
          Qb = this.bannerPlacementByBloxdId.get(Lb);
        void 0 !== Qb && (this.bannerPlacementByBloxdId.delete(Lb), this.bannerFirstResponseSeen.delete(Qb), console.log(`AD ${Lb}: AdMob clearBanner placementId=${Qb}`), Sb.appBridge.emit("ads.hideBanner", {
          placementId: Qb
        }))
      }
      canShowBloxdAd(bb) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);