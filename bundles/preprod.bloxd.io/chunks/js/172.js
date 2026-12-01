export const id = 172;
export const ids = [172];
export const modules = {
  8072: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      AdMobSdkAdaptor: () => OF
    });
    var HF = pF(1516),
      oF = pF(20),
      vF = pF(1937),
      WF = pF(1985),
      tF = pF(175),
      KF = pF(1695),
      zF = pF(1710),
      CF = pF(1702);

    function qF(FF, jF, pF) {
      try {
        (0, zF.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: FF,
          durationMs: (0, CF.c)(jF, tF.S),
          ...void 0 !== pF && {
            elementValue: pF
          },
          ...(0, KF.e)()
        })
      } catch (HF) {
        console.error("App ad milestones failed:", HF)
      }
    }
    const gF = new Set(["busy", "unsupported", "notInApp"]);
    const iF = [];
    let lF = !1;

    function sF(FF) {
      const jF = iF.find((jF => jF.requestName === FF));
      void 0 === jF || jF.opened || (jF.opened = !0, qF("app_ad_opened", performance.now() - jF.requestedAtMs))
    }

    function ZF(FF, jF, pF, HF, oF) {
      const tF = performance.now();
      queueMicrotask((() => {
        ! function(FF, jF, pF, HF, oF, tF) {
          qF("app_ad_requested", pF, FF), lF || (lF = !0, (0, vF.e)(sF));
          const KF = {
            requestName: jF,
            requestedAtMs: pF,
            opened: !1
          };
          iF.push(KF);
          let zF = !1;
          const CF = () => {
            !zF && document.hidden && (zF = !0, qF("app_ad_hidden_proxy", performance.now() - pF))
          };
          document.addEventListener("visibilitychange", CF);
          let ZF = "error";
          HF.then((FF => {
            ZF = tF(FF), yF(KF, CF)
          }), (FF => {
            ZF = function(FF) {
              return FF instanceof WF.e ? "timeout" === FF.code ? "timeout" : gF.has(FF.code) ? "refused" : "error" : "error"
            }(FF), yF(KF, CF)
          })), oF.finally((() => {
            qF("app_ad_closed", performance.now() - pF, ZF)
          }))
        }(FF, jF, tF, pF, HF, oF)
      }))
    }

    function yF(FF, jF) {
      document.removeEventListener("visibilitychange", jF), iF.splice(iF.indexOf(FF), 1)
    }
    var JF = pF(121),
      RF = pF(5106),
      DF = pF(362),
      hF = pF(1999);
    const bF = {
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
    class OF extends HF.c {
      constructor(FF) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = bF[FF], vF.c.on("ads.bannerStatus", (FF => {
          let {
            placementId: jF,
            shown: pF,
            error: HF
          } = FF;
          const oF = !this.bannerFirstResponseSeen.has(jF);
          this.bannerFirstResponseSeen.add(jF), oF ? ((0, hF.k)(pF), pF ? console.log(`AD ${jF}: AdMob banner loaded`) : console.warn(`AD ${jF}: AdMob banner failed to load: ${HF}`)) : pF || console.warn(`AD ${jF}: AdMob banner refresh failed: ${HF}`)
        }))
      }
      static async setup() {
        const FF = "mobileIos" === JF.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${FF}`), new OF(FF)
      }
      muteGameDuring(FF) {
        return this.fullScreenAdsInFlight++, oF.e.set({
          soundOnFromAd: !1
        }), FF.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && oF.e.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(FF, jF) {
        const pF = this.adUnitIds.rewarded,
          HF = vF.c.request("ads.showRewarded", {
            placementId: pF
          });
        ZF("rewarded", "ads.showRewarded", HF, this.muteGameDuring(HF).then((pF => {
          let {
            rewarded: HF
          } = pF;
          HF ? FF() : jF()
        }), (FF => {
          console.warn(`AD ${pF}: AdMob rewarded failed:`, FF), jF()
        })), (FF => {
          let {
            rewarded: jF
          } = FF;
          return jF ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(FF, jF) {
        const pF = this.adUnitIds.interstitial,
          HF = vF.c.request("ads.showInterstitial", {
            placementId: pF
          });
        ZF(jF, "ads.showInterstitial", HF, this.muteGameDuring(HF).then((() => {
          FF()
        }), (jF => {
          console.warn(`AD ${pF}: AdMob interstitial failed:`, jF), FF()
        })), (FF => {
          let {
            shown: jF
          } = FF;
          return jF ? "shown" : "not_shown"
        }))
      }
      renderBanner(FF) {
        const jF = (0, RF.b)(FF),
          pF = this.adUnitIds.banners[jF];
        if (void 0 === pF) return;
        const HF = document.getElementById(FF.divId);
        if (!HF) return void console.warn(`AD ${jF}: AdMob renderBanner called but div ${FF.divId} is not in DOM`);
        const oF = HF.getBoundingClientRect(),
          WF = window.innerWidth,
          tF = window.innerHeight;
        if (0 === WF || 0 === tF) return void console.warn(`AD ${jF}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const KF = {
          x1: DF.c.clamp(oF.left / WF * 100, 0, 100),
          y1: DF.c.clamp(oF.top / tF * 100, 0, 100),
          x2: DF.c.clamp(oF.right / WF * 100, 0, 100),
          y2: DF.c.clamp(oF.bottom / tF * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(jF, pF), console.log(`AD ${jF}: AdMob renderBanner placementId=${pF} box=`, KF), (0, hF.h)("site_sdk"), vF.c.emit("ads.showBanner", {
          placementId: pF,
          ...KF
        })
      }
      clearBanner(FF) {
        const jF = (0, RF.b)(FF),
          pF = this.bannerPlacementByBloxdId.get(jF);
        void 0 !== pF && (this.bannerPlacementByBloxdId.delete(jF), this.bannerFirstResponseSeen.delete(pF), console.log(`AD ${jF}: AdMob clearBanner placementId=${pF}`), vF.c.emit("ads.hideBanner", {
          placementId: pF
        }))
      }
      canShowBloxdAd(FF) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);