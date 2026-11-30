export const id = 168;
export const ids = [168];
export const modules = {
  7986: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      AdMobSdkAdaptor: () => wC
    });
    var oC = lC(1532),
      aC = lC(22),
      PC = lC(1941),
      AC = lC(1974),
      KC = lC(216),
      LC = lC(1731),
      vC = lC(1744),
      bC = lC(1735);

    function cC(CC, DC, lC) {
      try {
        (0, vC.n)({
          type: "milestone",
          milestone: CC,
          durationMs: (0, bC.d)(DC, KC.$),
          ...void 0 !== lC && {
            elementValue: lC
          },
          ...(0, LC.b)()
        })
      } catch (oC) {
        console.error("App ad milestones failed:", oC)
      }
    }
    const hC = new Set(["busy", "unsupported", "notInApp"]);
    const kC = [];
    let QC = !1;

    function rC(CC) {
      const DC = kC.find((DC => DC.requestName === CC));
      void 0 === DC || DC.opened || (DC.opened = !0, cC("app_ad_opened", performance.now() - DC.requestedAtMs))
    }

    function yC(CC, DC, lC, oC, aC) {
      const KC = performance.now();
      queueMicrotask((() => {
        ! function(CC, DC, lC, oC, aC, KC) {
          cC("app_ad_requested", lC, CC), QC || (QC = !0, (0, PC.j)(rC));
          const LC = {
            requestName: DC,
            requestedAtMs: lC,
            opened: !1
          };
          kC.push(LC);
          let vC = !1;
          const bC = () => {
            !vC && document.hidden && (vC = !0, cC("app_ad_hidden_proxy", performance.now() - lC))
          };
          document.addEventListener("visibilitychange", bC);
          let yC = "error";
          oC.then((CC => {
            yC = KC(CC), iC(LC, bC)
          }), (CC => {
            yC = function(CC) {
              return CC instanceof AC.e ? "timeout" === CC.code ? "timeout" : hC.has(CC.code) ? "refused" : "error" : "error"
            }(CC), iC(LC, bC)
          })), aC.finally((() => {
            cC("app_ad_closed", performance.now() - lC, yC)
          }))
        }(CC, DC, KC, lC, oC, aC)
      }))
    }

    function iC(CC, DC) {
      document.removeEventListener("visibilitychange", DC), kC.splice(kC.indexOf(CC), 1)
    }
    var XC = lC(157),
      RC = lC(5014),
      EC = lC(382),
      xC = lC(1997);
    const nC = {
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
    class wC extends oC.c {
      constructor(CC) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = nC[CC], PC.d.on("ads.bannerStatus", (CC => {
          let {
            placementId: DC,
            shown: lC,
            error: oC
          } = CC;
          const aC = !this.bannerFirstResponseSeen.has(DC);
          this.bannerFirstResponseSeen.add(DC), aC ? ((0, xC.h)(lC), lC ? console.log(`AD ${DC}: AdMob banner loaded`) : console.warn(`AD ${DC}: AdMob banner failed to load: ${oC}`)) : lC || console.warn(`AD ${DC}: AdMob banner refresh failed: ${oC}`)
        }))
      }
      static async setup() {
        const CC = "mobileIos" === XC.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${CC}`), new wC(CC)
      }
      muteGameDuring(CC) {
        return this.fullScreenAdsInFlight++, aC.e.set({
          soundOnFromAd: !1
        }), CC.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && aC.e.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(CC, DC) {
        const lC = this.adUnitIds.rewarded,
          oC = PC.d.request("ads.showRewarded", {
            placementId: lC
          });
        yC("rewarded", "ads.showRewarded", oC, this.muteGameDuring(oC).then((lC => {
          let {
            rewarded: oC
          } = lC;
          oC ? CC() : DC()
        }), (CC => {
          console.warn(`AD ${lC}: AdMob rewarded failed:`, CC), DC()
        })), (CC => {
          let {
            rewarded: DC
          } = CC;
          return DC ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(CC, DC) {
        const lC = this.adUnitIds.interstitial,
          oC = PC.d.request("ads.showInterstitial", {
            placementId: lC
          });
        yC(DC, "ads.showInterstitial", oC, this.muteGameDuring(oC).then((() => {
          CC()
        }), (DC => {
          console.warn(`AD ${lC}: AdMob interstitial failed:`, DC), CC()
        })), (CC => {
          let {
            shown: DC
          } = CC;
          return DC ? "shown" : "not_shown"
        }))
      }
      renderBanner(CC) {
        const DC = (0, RC.b)(CC),
          lC = this.adUnitIds.banners[DC];
        if (void 0 === lC) return;
        const oC = document.getElementById(CC.divId);
        if (!oC) return void console.warn(`AD ${DC}: AdMob renderBanner called but div ${CC.divId} is not in DOM`);
        const aC = oC.getBoundingClientRect(),
          AC = window.innerWidth,
          KC = window.innerHeight;
        if (0 === AC || 0 === KC) return void console.warn(`AD ${DC}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const LC = {
          x1: EC.d.clamp(aC.left / AC * 100, 0, 100),
          y1: EC.d.clamp(aC.top / KC * 100, 0, 100),
          x2: EC.d.clamp(aC.right / AC * 100, 0, 100),
          y2: EC.d.clamp(aC.bottom / KC * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(DC, lC), console.log(`AD ${DC}: AdMob renderBanner placementId=${lC} box=`, LC), (0, xC.g)("site_sdk"), PC.d.emit("ads.showBanner", {
          placementId: lC,
          ...LC
        })
      }
      clearBanner(CC) {
        const DC = (0, RC.b)(CC),
          lC = this.bannerPlacementByBloxdId.get(DC);
        void 0 !== lC && (this.bannerPlacementByBloxdId.delete(DC), this.bannerFirstResponseSeen.delete(lC), console.log(`AD ${DC}: AdMob clearBanner placementId=${lC}`), PC.d.emit("ads.hideBanner", {
          placementId: lC
        }))
      }
      canShowBloxdAd(CC) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);