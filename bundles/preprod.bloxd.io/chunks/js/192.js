export const id = 192;
export const ids = [192];
export const modules = {
  9195: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      AdMobSdkAdaptor: () => LT
    });
    var dT = NT(1698),
      yT = NT(26),
      rT = NT(6698),
      xT = NT(2164),
      YT = NT(2203),
      GT = NT(869),
      oT = NT(9197),
      VT = NT(1863),
      hT = NT(1870),
      mT = NT(1865);

    function WT(TT, wT, NT) {
      try {
        (0, hT.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: TT,
          durationMs: (0, mT.d)(wT, GT.bb),
          ...void 0 !== NT && {
            elementValue: NT
          },
          ...(0, VT.e)()
        })
      } catch (dT) {
        console.error("App ad milestones failed:", dT)
      }
    }
    const BT = new Set(["busy", "unsupported", "notInApp"]);
    const FT = [];
    let RT = !1;

    function ST(TT) {
      const wT = FT.find((wT => wT.requestName === TT));
      void 0 === wT || wT.opened || (wT.opened = !0, WT("app_ad_opened", performance.now() - wT.requestedAtMs))
    }

    function AT(TT, wT, NT, dT, yT) {
      const rT = performance.now();
      queueMicrotask((() => {
        ! function(TT, wT, NT, dT, yT, rT) {
          WT("app_ad_requested", NT, TT), RT || (RT = !0, (0, xT.observeAppRequestProgress)(ST));
          const GT = {
            requestName: wT,
            requestedAtMs: NT,
            opened: !1
          };
          FT.push(GT);
          let oT = !1;
          const VT = () => {
            !oT && document.hidden && (oT = !0, WT("app_ad_hidden_proxy", performance.now() - NT))
          };
          document.addEventListener("visibilitychange", VT);
          let hT = "error";
          dT.then((TT => {
            hT = rT(TT), DT(GT, VT)
          }), (TT => {
            hT = function(TT) {
              return TT instanceof YT.d ? "timeout" === TT.code ? "timeout" : BT.has(TT.code) ? "refused" : "error" : "error"
            }(TT), DT(GT, VT)
          })), yT.finally((() => {
            WT("app_ad_closed", performance.now() - NT, hT)
          }))
        }(TT, wT, rT, NT, dT, yT)
      }))
    }

    function DT(TT, wT) {
      document.removeEventListener("visibilitychange", wT), FT.splice(FT.indexOf(TT), 1)
    }(0, oT.h)((function(TT) {
      return FT.some((wT => wT.opened || TT - wT.requestedAtMs < 15e3))
    }));
    var MT = NT(792),
      uT = NT(6024),
      fT = NT(433),
      kT = NT(2217);
    const XT = Math.random() < .25,
      UT = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      lT = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      bT = new Set(GT.b);
    class gT {
      constructor(TT) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [wT, NT] of Object.entries(TT)) void 0 !== NT && this.slotByPlacement.set(NT, wT)
      }
      requested(TT, wT) {
        wT ? this.Kh(TT, "load", "superseded", null) : this.lastEventAtMs.set(TT, performance.now())
      }
      closed(TT, wT) {
        wT && this.Kh(TT, "load", "closed", null)
      }
      answered(TT, wT, NT, dT) {
        let {
          answersLoad: yT,
          up: rT,
          gh: xT
        } = wT;
        if (!rT && !yT) return;
        let YT = "refresh";
        rT ? yT ? YT = "load" : xT && (YT = "hidden") : YT = "late";
        const GT = function(TT, wT) {
          var NT, dT;
          if (TT) return "filled";
          if (null === wT) return "other";
          if (UT.has(wT)) return "kept_dropped";
          const yT = null === (NT = lT.exec(wT)) || void 0 === NT || null === (dT = NT[1]) || void 0 === dT ? void 0 : dT.replaceAll("-", "_");
          return void 0 !== yT && bT.has(yT) ? yT : "other"
        }(NT, dT);
        this.Kh(TT, YT, GT, dT), this.lastEventAtMs.set(TT, performance.now())
      }
      Kh(TT, wT, dT, yT) {
        const rT = this.slotByPlacement.get(TT);
        var xT, YT;
        if (XT && void 0 !== rT) try {
          var oT;
          const WT = performance.now();
          (0, hT.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, mT.d)(WT - (null !== (oT = this.lastEventAtMs.get(TT)) && void 0 !== oT ? oT : WT), GT.bb),
            elementValue: `${rT}:${wT}:${dT}`,
            ...(0, VT.e)()
          }), null !== yT && "kept_dropped" !== dT && (xT = `${rT}_${dT}`, YT = yT, Promise.resolve().then((() => NT(2279))).then((TT => {
            let {
              reportClientError: wT
            } = TT;
            wT("app_banner", YT, xT, !1, 3)
          }), (TT => {
            console.warn("App banner answers: couldn't load the error reporter", TT)
          })))
        } catch (WT) {
          console.warn("App banner answers failed:", WT)
        }
      }
    }
    const eT = {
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
    class LT extends dT.e {
      constructor(TT) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.adUnitIds = eT[TT], this.answers = new gT(this.adUnitIds.banners), xT.appBridge.on("ads.bannerStatus", (TT => {
          let {
            placementId: wT,
            shown: NT,
            error: dT
          } = TT;
          const yT = this.loadsAwaitingAnswer.delete(wT),
            rT = this.isPlacementUp(wT);
          if (this.answers.answered(wT, {
              answersLoad: yT,
              up: rT,
              gh: this.isPlacementKept(wT)
            }, NT, dT), !this.isPlacementUp(wT)) return yT && (0, kT.l)(NT), void console.debug(`AD ${wT}: AdMob banner report for a banner no longer up, ignored: shown=${NT} ${dT}`);
          const xT = !this.bannerFirstResponseSeen.has(wT);
          this.bannerFirstResponseSeen.add(wT), NT ? this.filledPlacements.add(wT) : (this.filledPlacements.delete(wT), this.dropKeptAdsOf(wT, dT)), xT ? ((0, kT.l)(NT), NT ? console.log(`AD ${wT}: AdMob banner loaded`) : console.warn(`AD ${wT}: AdMob banner failed to load: ${dT}`)) : NT || console.warn(`AD ${wT}: AdMob banner not shown after its first load: ${dT}`)
        }))
      }
      static async setup() {
        const TT = "mobileIos" === MT.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${TT}`), new LT(TT)
      }
      muteGameDuring(TT) {
        return this.fullScreenAdsInFlight++, yT.b.set({
          soundOnFromAd: !1
        }), TT.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (yT.b.set({
            soundOnFromAd: !0
          }), rT.e.recoverAudio())
        }))
      }
      playRewarded(TT, wT) {
        const NT = this.adUnitIds.rewarded,
          dT = xT.appBridge.request("ads.showRewarded", {
            placementId: NT
          });
        AT("rewarded", "ads.showRewarded", dT, this.muteGameDuring(dT).then((NT => {
          let {
            rewarded: dT
          } = NT;
          dT ? TT() : wT()
        }), (TT => {
          console.warn(`AD ${NT}: AdMob rewarded failed:`, TT), wT()
        })), (TT => {
          let {
            rewarded: wT
          } = TT;
          return wT ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(TT, wT) {
        const NT = this.adUnitIds.interstitial,
          dT = xT.appBridge.request("ads.showInterstitial", {
            placementId: NT
          });
        AT(wT, "ads.showInterstitial", dT, this.muteGameDuring(dT).then((() => {
          TT()
        }), (wT => {
          console.warn(`AD ${NT}: AdMob interstitial failed:`, wT), TT()
        })), (TT => {
          let {
            shown: wT
          } = TT;
          return wT ? "shown" : "not_shown"
        }))
      }
      renderBanner(TT) {
        const wT = (0, uT.e)(TT),
          NT = this.adUnitIds.banners[wT];
        if (void 0 === NT) return;
        const dT = document.getElementById(TT.divId);
        if (!dT) return console.warn(`AD ${wT}: AdMob renderBanner called but div ${TT.divId} is not in DOM`), void this.clearKeptBanner(TT);
        const yT = dT.getBoundingClientRect(),
          rT = window.innerWidth,
          YT = window.innerHeight;
        if (0 === rT || 0 === YT) return console.warn(`AD ${wT}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(TT);
        const GT = {
            x1: fT.d.clamp(yT.left / rT * 100, 0, 100),
            y1: fT.d.clamp(yT.top / YT * 100, 0, 100),
            x2: fT.d.clamp(yT.right / rT * 100, 0, 100),
            y2: fT.d.clamp(yT.bottom / YT * 100, 0, 100)
          },
          oT = this.bannerPlacementByBloxdId.get(wT) === NT,
          VT = this.keptBloxdIds.has(wT) && oT;
        this.keptBloxdIds.delete(wT), this.bannerPlacementByBloxdId.set(wT, NT), this.renderedDivByBloxdId.set(wT, TT.divId), console.log(`AD ${wT}: AdMob renderBanner placementId=${NT}${VT?" (kept ad)":""} box=`, GT), VT || (this.filledPlacements.delete(NT), this.answers.requested(NT, oT && this.loadsAwaitingAnswer.has(NT)), this.loadsAwaitingAnswer.add(NT), (0, kT.h)("site_sdk")), xT.appBridge.emit("ads.showBanner", {
          placementId: NT,
          ...GT
        })
      }
      clearBanner(TT) {
        const wT = (0, uT.e)(TT),
          NT = this.bannerPlacementByBloxdId.get(wT);
        if (void 0 === NT) return;
        const dT = this.renderedDivByBloxdId.get(wT);
        dT === TT.divId ? (console.log(`AD ${wT}: AdMob clearBanner placementId=${NT}`), this.dropBanner(wT, NT)) : console.log(`AD ${wT}: AdMob clearBanner for ${TT.divId} ignored: the slot's banner is ${dT}'s`)
      }
      dropBanner(TT, wT) {
        this.answers.closed(wT, this.loadsAwaitingAnswer.has(wT)), this.bannerPlacementByBloxdId.delete(TT), this.renderedDivByBloxdId.delete(TT), this.keptBloxdIds.delete(TT), this.bannerFirstResponseSeen.delete(wT), this.filledPlacements.delete(wT), xT.appBridge.emit("ads.hideBanner", {
          placementId: wT
        })
      }
      isBannerKept(TT) {
        return this.keptBloxdIds.has((0, uT.e)(TT))
      }
      hideKeepingBanner(TT) {
        const wT = (0, uT.e)(TT),
          NT = this.bannerPlacementByBloxdId.get(wT);
        return !(void 0 === NT || !this.filledPlacements.has(NT) || !xT.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(wT), console.log(`AD ${wT}: AdMob hides its banner, keeping the ad, placementId=${NT}`), xT.appBridge.emit("ads.hideBanner", {
          placementId: NT,
          keep: !0
        }), !0)
      }
      clearKeptBanner(TT) {
        const wT = (0, uT.e)(TT),
          NT = this.bannerPlacementByBloxdId.get(wT);
        this.keptBloxdIds.has(wT) && void 0 !== NT && (console.log(`AD ${wT}: AdMob drops its kept ad, placementId=${NT}`), this.dropBanner(wT, NT))
      }
      isPlacementKept(TT) {
        for (const wT of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(wT) === TT) return !0;
        return !1
      }
      isPlacementUp(TT) {
        for (const wT of this.bannerPlacementByBloxdId.values())
          if (wT === TT) return !0;
        return !1
      }
      dropKeptAdsOf(TT, wT) {
        for (const NT of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(NT) === TT && (console.log(`AD ${NT}: AdMob drops its kept ad (${wT}), placementId=${TT}`), this.dropBanner(NT, TT))
      }
      canShowBloxdAd(TT) {
        return !1
      }
    }
  },
  9197: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      h: () => yT
    });
    let dT = null;

    function yT(TT) {
      dT = TT
    }

    function rT(TT) {
      return null !== dT && dT(TT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);