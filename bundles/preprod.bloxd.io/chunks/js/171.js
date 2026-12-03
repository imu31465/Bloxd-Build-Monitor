export const id = 171;
export const ids = [171];
export const modules = {
  8507: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      AdMobSdkAdaptor: () => HI
    });
    var WI = sI(1678),
      QI = sI(30),
      TI = sI(2134),
      eI = sI(2169),
      gI = sI(226),
      MI = sI(1875),
      OI = sI(1887),
      lI = sI(1881);

    function AI(II, RI, sI) {
      try {
        (0, OI.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: II,
          durationMs: (0, lI.b)(RI, gI.V),
          ...void 0 !== sI && {
            elementValue: sI
          },
          ...(0, MI.d)()
        })
      } catch (WI) {
        console.error("App ad milestones failed:", WI)
      }
    }
    const cI = new Set(["busy", "unsupported", "notInApp"]);
    const zI = [];
    let JI = !1;

    function qI(II) {
      const RI = zI.find((RI => RI.requestName === II));
      void 0 === RI || RI.opened || (RI.opened = !0, AI("app_ad_opened", performance.now() - RI.requestedAtMs))
    }

    function XI(II, RI, sI, WI, QI) {
      const gI = performance.now();
      queueMicrotask((() => {
        ! function(II, RI, sI, WI, QI, gI) {
          AI("app_ad_requested", sI, II), JI || (JI = !0, (0, TI.observeAppRequestProgress)(qI));
          const MI = {
            requestName: RI,
            requestedAtMs: sI,
            opened: !1
          };
          zI.push(MI);
          let OI = !1;
          const lI = () => {
            !OI && document.hidden && (OI = !0, AI("app_ad_hidden_proxy", performance.now() - sI))
          };
          document.addEventListener("visibilitychange", lI);
          let XI = "error";
          WI.then((II => {
            XI = gI(II), wI(MI, lI)
          }), (II => {
            XI = function(II) {
              return II instanceof eI.e ? "timeout" === II.code ? "timeout" : cI.has(II.code) ? "refused" : "error" : "error"
            }(II), wI(MI, lI)
          })), QI.finally((() => {
            AI("app_ad_closed", performance.now() - sI, XI)
          }))
        }(II, RI, gI, sI, WI, QI)
      }))
    }

    function wI(II, RI) {
      document.removeEventListener("visibilitychange", RI), zI.splice(zI.indexOf(II), 1)
    }
    var EI = sI(157),
      kI = sI(5450),
      bI = sI(421),
      xI = sI(2188);
    const SI = {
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
    class HI extends WI.b {
      constructor(II) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = SI[II], TI.appBridge.on("ads.bannerStatus", (II => {
          let {
            placementId: RI,
            shown: sI,
            error: WI
          } = II;
          const QI = !this.bannerFirstResponseSeen.has(RI);
          this.bannerFirstResponseSeen.add(RI), QI ? ((0, xI.l)(sI), sI ? console.log(`AD ${RI}: AdMob banner loaded`) : console.warn(`AD ${RI}: AdMob banner failed to load: ${WI}`)) : sI || console.warn(`AD ${RI}: AdMob banner refresh failed: ${WI}`)
        }))
      }
      static async setup() {
        const II = "mobileIos" === EI.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${II}`), new HI(II)
      }
      muteGameDuring(II) {
        return this.fullScreenAdsInFlight++, QI.b.set({
          soundOnFromAd: !1
        }), II.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && QI.b.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(II, RI) {
        const sI = this.adUnitIds.rewarded,
          WI = TI.appBridge.request("ads.showRewarded", {
            placementId: sI
          });
        XI("rewarded", "ads.showRewarded", WI, this.muteGameDuring(WI).then((sI => {
          let {
            rewarded: WI
          } = sI;
          WI ? II() : RI()
        }), (II => {
          console.warn(`AD ${sI}: AdMob rewarded failed:`, II), RI()
        })), (II => {
          let {
            rewarded: RI
          } = II;
          return RI ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(II, RI) {
        const sI = this.adUnitIds.interstitial,
          WI = TI.appBridge.request("ads.showInterstitial", {
            placementId: sI
          });
        XI(RI, "ads.showInterstitial", WI, this.muteGameDuring(WI).then((() => {
          II()
        }), (RI => {
          console.warn(`AD ${sI}: AdMob interstitial failed:`, RI), II()
        })), (II => {
          let {
            shown: RI
          } = II;
          return RI ? "shown" : "not_shown"
        }))
      }
      renderBanner(II) {
        const RI = (0, kI.b)(II),
          sI = this.adUnitIds.banners[RI];
        if (void 0 === sI) return;
        const WI = document.getElementById(II.divId);
        if (!WI) return void console.warn(`AD ${RI}: AdMob renderBanner called but div ${II.divId} is not in DOM`);
        const QI = WI.getBoundingClientRect(),
          eI = window.innerWidth,
          gI = window.innerHeight;
        if (0 === eI || 0 === gI) return void console.warn(`AD ${RI}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const MI = {
          x1: bI.b.clamp(QI.left / eI * 100, 0, 100),
          y1: bI.b.clamp(QI.top / gI * 100, 0, 100),
          x2: bI.b.clamp(QI.right / eI * 100, 0, 100),
          y2: bI.b.clamp(QI.bottom / gI * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(RI, sI), console.log(`AD ${RI}: AdMob renderBanner placementId=${sI} box=`, MI), (0, xI.i)("site_sdk"), TI.appBridge.emit("ads.showBanner", {
          placementId: sI,
          ...MI
        })
      }
      clearBanner(II) {
        const RI = (0, kI.b)(II),
          sI = this.bannerPlacementByBloxdId.get(RI);
        void 0 !== sI && (this.bannerPlacementByBloxdId.delete(RI), this.bannerFirstResponseSeen.delete(sI), console.log(`AD ${RI}: AdMob clearBanner placementId=${sI}`), TI.appBridge.emit("ads.hideBanner", {
          placementId: sI
        }))
      }
      canShowBloxdAd(II) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);