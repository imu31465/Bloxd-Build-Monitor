export const id = 176;
export const ids = [176];
export const modules = {
  9214: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      AdMobSdkAdaptor: () => wN
    });
    var tN = eN(1641),
      ON = eN(21),
      VN = eN(6673),
      uN = eN(2103),
      KN = eN(2130),
      HN = eN(880),
      FN = eN(1845),
      fN = eN(1855),
      rN = eN(1853);

    function dN(NN, nN, eN) {
      try {
        (0, fN.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: NN,
          durationMs: (0, rN.b)(nN, HN.U),
          ...void 0 !== eN && {
            elementValue: eN
          },
          ...(0, FN.d)()
        })
      } catch (tN) {
        console.error("App ad milestones failed:", tN)
      }
    }
    const LN = new Set(["busy", "unsupported", "notInApp"]);
    const BN = [];
    let jN = !1;

    function TN(NN) {
      const nN = BN.find((nN => nN.requestName === NN));
      void 0 === nN || nN.opened || (nN.opened = !0, dN("app_ad_opened", performance.now() - nN.requestedAtMs))
    }

    function hN(NN, nN, eN, tN, ON) {
      const VN = performance.now();
      queueMicrotask((() => {
        ! function(NN, nN, eN, tN, ON, VN) {
          dN("app_ad_requested", eN, NN), jN || (jN = !0, (0, uN.observeAppRequestProgress)(TN));
          const HN = {
            requestName: nN,
            requestedAtMs: eN,
            opened: !1
          };
          BN.push(HN);
          let FN = !1;
          const fN = () => {
            !FN && document.hidden && (FN = !0, dN("app_ad_hidden_proxy", performance.now() - eN))
          };
          document.addEventListener("visibilitychange", fN);
          let rN = "error";
          tN.then((NN => {
            rN = VN(NN), RN(HN, fN)
          }), (NN => {
            rN = function(NN) {
              return NN instanceof KN.c ? "timeout" === NN.code ? "timeout" : LN.has(NN.code) ? "refused" : "error" : "error"
            }(NN), RN(HN, fN)
          })), ON.finally((() => {
            dN("app_ad_closed", performance.now() - eN, rN)
          }))
        }(NN, nN, VN, eN, tN, ON)
      }))
    }

    function RN(NN, nN) {
      document.removeEventListener("visibilitychange", nN), BN.splice(BN.indexOf(NN), 1)
    }
    var XN = eN(817),
      YN = eN(6004),
      gN = eN(448),
      JN = eN(2144);
    const iN = {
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
    class wN extends tN.d {
      constructor(NN) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = iN[NN], uN.appBridge.on("ads.bannerStatus", (NN => {
          let {
            placementId: nN,
            shown: eN,
            error: tN
          } = NN;
          const ON = !this.bannerFirstResponseSeen.has(nN);
          this.bannerFirstResponseSeen.add(nN), ON ? ((0, JN.k)(eN), eN ? console.log(`AD ${nN}: AdMob banner loaded`) : console.warn(`AD ${nN}: AdMob banner failed to load: ${tN}`)) : eN || console.warn(`AD ${nN}: AdMob banner refresh failed: ${tN}`)
        }))
      }
      static async setup() {
        const NN = "mobileIos" === XN.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${NN}`), new wN(NN)
      }
      muteGameDuring(NN) {
        return this.fullScreenAdsInFlight++, ON.d.set({
          soundOnFromAd: !1
        }), NN.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (ON.d.set({
            soundOnFromAd: !0
          }), VN.c.recoverAudio())
        }))
      }
      playRewarded(NN, nN) {
        const eN = this.adUnitIds.rewarded,
          tN = uN.appBridge.request("ads.showRewarded", {
            placementId: eN
          });
        hN("rewarded", "ads.showRewarded", tN, this.muteGameDuring(tN).then((eN => {
          let {
            rewarded: tN
          } = eN;
          tN ? NN() : nN()
        }), (NN => {
          console.warn(`AD ${eN}: AdMob rewarded failed:`, NN), nN()
        })), (NN => {
          let {
            rewarded: nN
          } = NN;
          return nN ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(NN, nN) {
        const eN = this.adUnitIds.interstitial,
          tN = uN.appBridge.request("ads.showInterstitial", {
            placementId: eN
          });
        hN(nN, "ads.showInterstitial", tN, this.muteGameDuring(tN).then((() => {
          NN()
        }), (nN => {
          console.warn(`AD ${eN}: AdMob interstitial failed:`, nN), NN()
        })), (NN => {
          let {
            shown: nN
          } = NN;
          return nN ? "shown" : "not_shown"
        }))
      }
      renderBanner(NN) {
        const nN = (0, YN.b)(NN),
          eN = this.adUnitIds.banners[nN];
        if (void 0 === eN) return;
        const tN = document.getElementById(NN.divId);
        if (!tN) return void console.warn(`AD ${nN}: AdMob renderBanner called but div ${NN.divId} is not in DOM`);
        const ON = tN.getBoundingClientRect(),
          VN = window.innerWidth,
          KN = window.innerHeight;
        if (0 === VN || 0 === KN) return void console.warn(`AD ${nN}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const HN = {
          x1: gN.d.clamp(ON.left / VN * 100, 0, 100),
          y1: gN.d.clamp(ON.top / KN * 100, 0, 100),
          x2: gN.d.clamp(ON.right / VN * 100, 0, 100),
          y2: gN.d.clamp(ON.bottom / KN * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(nN, eN), console.log(`AD ${nN}: AdMob renderBanner placementId=${eN} box=`, HN), (0, JN.i)("site_sdk"), uN.appBridge.emit("ads.showBanner", {
          placementId: eN,
          ...HN
        })
      }
      clearBanner(NN) {
        const nN = (0, YN.b)(NN),
          eN = this.bannerPlacementByBloxdId.get(nN);
        void 0 !== eN && (this.bannerPlacementByBloxdId.delete(nN), this.bannerFirstResponseSeen.delete(eN), console.log(`AD ${nN}: AdMob clearBanner placementId=${eN}`), uN.appBridge.emit("ads.hideBanner", {
          placementId: eN
        }))
      }
      canShowBloxdAd(NN) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);