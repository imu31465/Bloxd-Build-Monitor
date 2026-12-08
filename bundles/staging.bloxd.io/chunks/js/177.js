export const id = 177;
export const ids = [177];
export const modules = {
  8826: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      AdMobSdkAdaptor: () => hP
    });
    var AP = RP(1635),
      fP = RP(16),
      sP = RP(6326),
      SP = RP(2084),
      GP = RP(2129),
      lP = RP(886),
      wP = RP(1828),
      IP = RP(1835),
      gP = RP(1830);

    function jP(PP, JP, RP) {
      try {
        (0, IP.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: PP,
          durationMs: (0, gP.d)(JP, lP.W),
          ...void 0 !== RP && {
            elementValue: RP
          },
          ...(0, wP.c)()
        })
      } catch (AP) {
        console.error("App ad milestones failed:", AP)
      }
    }
    const vP = new Set(["busy", "unsupported", "notInApp"]);
    const yP = [];
    let zP = !1;

    function pP(PP) {
      const JP = yP.find((JP => JP.requestName === PP));
      void 0 === JP || JP.opened || (JP.opened = !0, jP("app_ad_opened", performance.now() - JP.requestedAtMs))
    }

    function xP(PP, JP, RP, AP, fP) {
      const sP = performance.now();
      queueMicrotask((() => {
        ! function(PP, JP, RP, AP, fP, sP) {
          jP("app_ad_requested", RP, PP), zP || (zP = !0, (0, SP.observeAppRequestProgress)(pP));
          const lP = {
            requestName: JP,
            requestedAtMs: RP,
            opened: !1
          };
          yP.push(lP);
          let wP = !1;
          const IP = () => {
            !wP && document.hidden && (wP = !0, jP("app_ad_hidden_proxy", performance.now() - RP))
          };
          document.addEventListener("visibilitychange", IP);
          let gP = "error";
          AP.then((PP => {
            gP = sP(PP), LP(lP, IP)
          }), (PP => {
            gP = function(PP) {
              return PP instanceof GP.b ? "timeout" === PP.code ? "timeout" : vP.has(PP.code) ? "refused" : "error" : "error"
            }(PP), LP(lP, IP)
          })), fP.finally((() => {
            jP("app_ad_closed", performance.now() - RP, gP)
          }))
        }(PP, JP, sP, RP, AP, fP)
      }))
    }

    function LP(PP, JP) {
      document.removeEventListener("visibilitychange", JP), yP.splice(yP.indexOf(PP), 1)
    }
    var HP = RP(832),
      ZP = RP(5670),
      nP = RP(457),
      DP = RP(2145);
    const TP = {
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
    class hP extends AP.c {
      constructor(PP) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = TP[PP], SP.appBridge.on("ads.bannerStatus", (PP => {
          let {
            placementId: JP,
            shown: RP,
            error: AP
          } = PP;
          const fP = !this.bannerFirstResponseSeen.has(JP);
          this.bannerFirstResponseSeen.add(JP), fP ? ((0, DP.k)(RP), RP ? console.log(`AD ${JP}: AdMob banner loaded`) : console.warn(`AD ${JP}: AdMob banner failed to load: ${AP}`)) : RP || console.warn(`AD ${JP}: AdMob banner refresh failed: ${AP}`)
        }))
      }
      static async setup() {
        const PP = "mobileIos" === HP.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${PP}`), new hP(PP)
      }
      muteGameDuring(PP) {
        return this.fullScreenAdsInFlight++, fP.e.set({
          soundOnFromAd: !1
        }), PP.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (fP.e.set({
            soundOnFromAd: !0
          }), sP.b.recoverAudio())
        }))
      }
      playRewarded(PP, JP) {
        const RP = this.adUnitIds.rewarded,
          AP = SP.appBridge.request("ads.showRewarded", {
            placementId: RP
          });
        xP("rewarded", "ads.showRewarded", AP, this.muteGameDuring(AP).then((RP => {
          let {
            rewarded: AP
          } = RP;
          AP ? PP() : JP()
        }), (PP => {
          console.warn(`AD ${RP}: AdMob rewarded failed:`, PP), JP()
        })), (PP => {
          let {
            rewarded: JP
          } = PP;
          return JP ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(PP, JP) {
        const RP = this.adUnitIds.interstitial,
          AP = SP.appBridge.request("ads.showInterstitial", {
            placementId: RP
          });
        xP(JP, "ads.showInterstitial", AP, this.muteGameDuring(AP).then((() => {
          PP()
        }), (JP => {
          console.warn(`AD ${RP}: AdMob interstitial failed:`, JP), PP()
        })), (PP => {
          let {
            shown: JP
          } = PP;
          return JP ? "shown" : "not_shown"
        }))
      }
      renderBanner(PP) {
        const JP = (0, ZP.e)(PP),
          RP = this.adUnitIds.banners[JP];
        if (void 0 === RP) return;
        const AP = document.getElementById(PP.divId);
        if (!AP) return void console.warn(`AD ${JP}: AdMob renderBanner called but div ${PP.divId} is not in DOM`);
        const fP = AP.getBoundingClientRect(),
          sP = window.innerWidth,
          GP = window.innerHeight;
        if (0 === sP || 0 === GP) return void console.warn(`AD ${JP}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const lP = {
          x1: nP.b.clamp(fP.left / sP * 100, 0, 100),
          y1: nP.b.clamp(fP.top / GP * 100, 0, 100),
          x2: nP.b.clamp(fP.right / sP * 100, 0, 100),
          y2: nP.b.clamp(fP.bottom / GP * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(JP, RP), console.log(`AD ${JP}: AdMob renderBanner placementId=${RP} box=`, lP), (0, DP.h)("site_sdk"), SP.appBridge.emit("ads.showBanner", {
          placementId: RP,
          ...lP
        })
      }
      clearBanner(PP) {
        const JP = (0, ZP.e)(PP),
          RP = this.bannerPlacementByBloxdId.get(JP);
        void 0 !== RP && (this.bannerPlacementByBloxdId.delete(JP), this.bannerFirstResponseSeen.delete(RP), console.log(`AD ${JP}: AdMob clearBanner placementId=${RP}`), SP.appBridge.emit("ads.hideBanner", {
          placementId: RP
        }))
      }
      canShowBloxdAd(PP) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);