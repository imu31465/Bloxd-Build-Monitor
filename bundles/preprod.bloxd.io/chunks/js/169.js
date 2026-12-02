export const id = 169;
export const ids = [169];
export const modules = {
  8218: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      AdMobSdkAdaptor: () => lV
    });
    var tV = PV(1553),
      pV = PV(24),
      fV = PV(1999),
      IV = PV(2036),
      SV = PV(207),
      gV = PV(1768),
      jV = PV(1780),
      ZV = PV(1772);

    function cV(VV, XV, PV) {
      try {
        (0, jV.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: VV,
          durationMs: (0, ZV.b)(XV, SV.W),
          ...void 0 !== PV && {
            elementValue: PV
          },
          ...(0, gV.d)()
        })
      } catch (tV) {
        console.error("App ad milestones failed:", tV)
      }
    }
    const bV = new Set(["busy", "unsupported", "notInApp"]);
    const kV = [];
    let LV = !1;

    function TV(VV) {
      const XV = kV.find((XV => XV.requestName === VV));
      void 0 === XV || XV.opened || (XV.opened = !0, cV("app_ad_opened", performance.now() - XV.requestedAtMs))
    }

    function wV(VV, XV, PV, tV, pV) {
      const SV = performance.now();
      queueMicrotask((() => {
        ! function(VV, XV, PV, tV, pV, SV) {
          cV("app_ad_requested", PV, VV), LV || (LV = !0, (0, fV.observeAppRequestProgress)(TV));
          const gV = {
            requestName: XV,
            requestedAtMs: PV,
            opened: !1
          };
          kV.push(gV);
          let jV = !1;
          const ZV = () => {
            !jV && document.hidden && (jV = !0, cV("app_ad_hidden_proxy", performance.now() - PV))
          };
          document.addEventListener("visibilitychange", ZV);
          let wV = "error";
          tV.then((VV => {
            wV = SV(VV), nV(gV, ZV)
          }), (VV => {
            wV = function(VV) {
              return VV instanceof IV.b ? "timeout" === VV.code ? "timeout" : bV.has(VV.code) ? "refused" : "error" : "error"
            }(VV), nV(gV, ZV)
          })), pV.finally((() => {
            cV("app_ad_closed", performance.now() - PV, wV)
          }))
        }(VV, XV, SV, PV, tV, pV)
      }))
    }

    function nV(VV, XV) {
      document.removeEventListener("visibilitychange", XV), kV.splice(kV.indexOf(VV), 1)
    }
    var eV = PV(146),
      sV = PV(5314),
      YV = PV(411),
      UV = PV(2054);
    const CV = {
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
    class lV extends tV.e {
      constructor(VV) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = CV[VV], fV.appBridge.on("ads.bannerStatus", (VV => {
          let {
            placementId: XV,
            shown: PV,
            error: tV
          } = VV;
          const pV = !this.bannerFirstResponseSeen.has(XV);
          this.bannerFirstResponseSeen.add(XV), pV ? ((0, UV.e)(PV), PV ? console.log(`AD ${XV}: AdMob banner loaded`) : console.warn(`AD ${XV}: AdMob banner failed to load: ${tV}`)) : PV || console.warn(`AD ${XV}: AdMob banner refresh failed: ${tV}`)
        }))
      }
      static async setup() {
        const VV = "mobileIos" === eV.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${VV}`), new lV(VV)
      }
      muteGameDuring(VV) {
        return this.fullScreenAdsInFlight++, pV.b.set({
          soundOnFromAd: !1
        }), VV.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && pV.b.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(VV, XV) {
        const PV = this.adUnitIds.rewarded,
          tV = fV.appBridge.request("ads.showRewarded", {
            placementId: PV
          });
        wV("rewarded", "ads.showRewarded", tV, this.muteGameDuring(tV).then((PV => {
          let {
            rewarded: tV
          } = PV;
          tV ? VV() : XV()
        }), (VV => {
          console.warn(`AD ${PV}: AdMob rewarded failed:`, VV), XV()
        })), (VV => {
          let {
            rewarded: XV
          } = VV;
          return XV ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(VV, XV) {
        const PV = this.adUnitIds.interstitial,
          tV = fV.appBridge.request("ads.showInterstitial", {
            placementId: PV
          });
        wV(XV, "ads.showInterstitial", tV, this.muteGameDuring(tV).then((() => {
          VV()
        }), (XV => {
          console.warn(`AD ${PV}: AdMob interstitial failed:`, XV), VV()
        })), (VV => {
          let {
            shown: XV
          } = VV;
          return XV ? "shown" : "not_shown"
        }))
      }
      renderBanner(VV) {
        const XV = (0, sV.d)(VV),
          PV = this.adUnitIds.banners[XV];
        if (void 0 === PV) return;
        const tV = document.getElementById(VV.divId);
        if (!tV) return void console.warn(`AD ${XV}: AdMob renderBanner called but div ${VV.divId} is not in DOM`);
        const pV = tV.getBoundingClientRect(),
          IV = window.innerWidth,
          SV = window.innerHeight;
        if (0 === IV || 0 === SV) return void console.warn(`AD ${XV}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const gV = {
          x1: YV.e.clamp(pV.left / IV * 100, 0, 100),
          y1: YV.e.clamp(pV.top / SV * 100, 0, 100),
          x2: YV.e.clamp(pV.right / IV * 100, 0, 100),
          y2: YV.e.clamp(pV.bottom / SV * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(XV, PV), console.log(`AD ${XV}: AdMob renderBanner placementId=${PV} box=`, gV), (0, UV.d)("site_sdk"), fV.appBridge.emit("ads.showBanner", {
          placementId: PV,
          ...gV
        })
      }
      clearBanner(VV) {
        const XV = (0, sV.d)(VV),
          PV = this.bannerPlacementByBloxdId.get(XV);
        void 0 !== PV && (this.bannerPlacementByBloxdId.delete(XV), this.bannerFirstResponseSeen.delete(PV), console.log(`AD ${XV}: AdMob clearBanner placementId=${PV}`), fV.appBridge.emit("ads.hideBanner", {
          placementId: PV
        }))
      }
      canShowBloxdAd(VV) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);