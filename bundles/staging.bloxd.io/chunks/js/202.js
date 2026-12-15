export const id = 202;
export const ids = [202];
export const modules = {
  9659: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      AdMobSdkAdaptor: () => TD
    });
    var kD = FD(1717),
      sD = FD(18),
      UD = FD(6939),
      xD = FD(2235),
      dD = FD(2268),
      uD = FD(861),
      pD = FD(9666),
      zD = FD(1908),
      jD = FD(1921),
      tD = FD(1915);

    function eD(DD, JD, FD) {
      try {
        (0, jD.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: DD,
          durationMs: (0, tD.d)(JD, uD.cb),
          ...void 0 !== FD && {
            elementValue: FD
          },
          ...(0, zD.b)()
        })
      } catch (kD) {
        console.error("App ad milestones failed:", kD)
      }
    }
    const yD = new Set(["busy", "unsupported", "notInApp"]);
    const hD = [];
    let rD = !1;

    function GD(DD) {
      const JD = hD.find((JD => JD.requestName === DD));
      void 0 === JD || JD.opened || (JD.opened = !0, eD("app_ad_opened", performance.now() - JD.requestedAtMs))
    }

    function BD(DD, JD, FD, kD, sD) {
      const UD = performance.now();
      queueMicrotask((() => {
        ! function(DD, JD, FD, kD, sD, UD) {
          eD("app_ad_requested", FD, DD), rD || (rD = !0, (0, xD.observeAppRequestProgress)(GD));
          const uD = {
            requestName: JD,
            requestedAtMs: FD,
            opened: !1
          };
          hD.push(uD);
          let pD = !1;
          const zD = () => {
            !pD && document.hidden && (pD = !0, eD("app_ad_hidden_proxy", performance.now() - FD))
          };
          document.addEventListener("visibilitychange", zD);
          let jD = "error";
          kD.then((DD => {
            jD = UD(DD), LD(uD, zD)
          }), (DD => {
            jD = function(DD) {
              return DD instanceof dD.e ? "timeout" === DD.code ? "timeout" : yD.has(DD.code) ? "refused" : "error" : "error"
            }(DD), LD(uD, zD)
          })), sD.finally((() => {
            eD("app_ad_closed", performance.now() - FD, jD)
          }))
        }(DD, JD, UD, FD, kD, sD)
      }))
    }

    function LD(DD, JD) {
      document.removeEventListener("visibilitychange", JD), hD.splice(hD.indexOf(DD), 1)
    }(0, pD.d)((function(DD) {
      return hD.some((JD => JD.opened || DD - JD.requestedAtMs < 15e3))
    }));
    var SD = FD(791),
      fD = FD(6264),
      nD = FD(424),
      qD = FD(2471);
    const ID = Math.random() < .25,
      cD = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      CD = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      ZD = new Set(uD.b);
    class VD {
      constructor(DD) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [JD, FD] of Object.entries(DD)) void 0 !== FD && this.slotByPlacement.set(FD, JD)
      }
      requested(DD, JD) {
        JD ? this.Bj(DD, "load", "superseded", null) : this.lastEventAtMs.set(DD, performance.now())
      }
      closed(DD, JD) {
        JD && this.Bj(DD, "load", "closed", null)
      }
      answered(DD, JD, FD, kD) {
        let {
          answersLoad: sD,
          up: UD,
          ej: xD
        } = JD;
        if (!UD && !sD) return;
        let dD = "refresh";
        UD ? sD ? dD = "load" : xD && (dD = "hidden") : dD = "late";
        const uD = function(DD, JD) {
          var FD, kD;
          if (DD) return "filled";
          if (null === JD) return "other";
          if (cD.has(JD)) return "kept_dropped";
          const sD = null === (FD = CD.exec(JD)) || void 0 === FD || null === (kD = FD[1]) || void 0 === kD ? void 0 : kD.replaceAll("-", "_");
          return void 0 !== sD && ZD.has(sD) ? sD : "other"
        }(FD, kD);
        this.Bj(DD, dD, uD, kD), this.lastEventAtMs.set(DD, performance.now())
      }
      Bj(DD, JD, kD, sD) {
        const UD = this.slotByPlacement.get(DD);
        var xD, dD;
        if (ID && void 0 !== UD) try {
          var pD;
          const eD = performance.now();
          (0, jD.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, tD.d)(eD - (null !== (pD = this.lastEventAtMs.get(DD)) && void 0 !== pD ? pD : eD), uD.cb),
            elementValue: `${UD}:${JD}:${kD}`,
            ...(0, zD.b)()
          }), null !== sD && "kept_dropped" !== kD && (xD = `${UD}_${kD}`, dD = sD, Promise.resolve().then((() => FD(2522))).then((DD => {
            let {
              reportClientError: JD
            } = DD;
            JD("app_banner", dD, xD, !1, 3)
          }), (DD => {
            console.warn("App banner answers: couldn't load the error reporter", DD)
          })))
        } catch (eD) {
          console.warn("App banner answers failed:", eD)
        }
      }
    }
    const bD = {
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
    class TD extends kD.d {
      constructor(DD) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.adUnitIds = bD[DD], this.answers = new VD(this.adUnitIds.banners), xD.appBridge.on("ads.bannerStatus", (DD => {
          let {
            placementId: JD,
            shown: FD,
            error: kD
          } = DD;
          const sD = this.loadsAwaitingAnswer.delete(JD),
            UD = this.isPlacementUp(JD);
          if (this.answers.answered(JD, {
              answersLoad: sD,
              up: UD,
              ej: this.isPlacementKept(JD)
            }, FD, kD), !this.isPlacementUp(JD)) return sD && (0, qD.g)(FD), void console.debug(`AD ${JD}: AdMob banner report for a banner no longer up, ignored: shown=${FD} ${kD}`);
          const xD = !this.bannerFirstResponseSeen.has(JD);
          this.bannerFirstResponseSeen.add(JD), FD ? this.filledPlacements.add(JD) : (this.filledPlacements.delete(JD), this.dropKeptAdsOf(JD, kD)), xD ? ((0, qD.g)(FD), FD ? console.log(`AD ${JD}: AdMob banner loaded`) : console.warn(`AD ${JD}: AdMob banner failed to load: ${kD}`)) : FD || console.warn(`AD ${JD}: AdMob banner not shown after its first load: ${kD}`)
        }))
      }
      static async setup() {
        const DD = "mobileIos" === SD.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${DD}`), new TD(DD)
      }
      muteGameDuring(DD) {
        return this.fullScreenAdsInFlight++, sD.e.set({
          soundOnFromAd: !1
        }), DD.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (sD.e.set({
            soundOnFromAd: !0
          }), UD.e.recoverAudio())
        }))
      }
      playRewarded(DD, JD) {
        const FD = this.adUnitIds.rewarded,
          kD = xD.appBridge.request("ads.showRewarded", {
            placementId: FD
          });
        BD("rewarded", "ads.showRewarded", kD, this.muteGameDuring(kD).then((FD => {
          let {
            rewarded: kD
          } = FD;
          kD ? DD() : JD()
        }), (DD => {
          console.warn(`AD ${FD}: AdMob rewarded failed:`, DD), JD()
        })), (DD => {
          let {
            rewarded: JD
          } = DD;
          return JD ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(DD, JD) {
        const FD = this.adUnitIds.interstitial,
          kD = xD.appBridge.request("ads.showInterstitial", {
            placementId: FD
          });
        BD(JD, "ads.showInterstitial", kD, this.muteGameDuring(kD).then((() => {
          DD()
        }), (JD => {
          console.warn(`AD ${FD}: AdMob interstitial failed:`, JD), DD()
        })), (DD => {
          let {
            shown: JD
          } = DD;
          return JD ? "shown" : "not_shown"
        }))
      }
      renderBanner(DD) {
        const JD = (0, fD.e)(DD),
          FD = this.adUnitIds.banners[JD];
        if (void 0 === FD) return;
        const kD = document.getElementById(DD.divId);
        if (!kD) return console.warn(`AD ${JD}: AdMob renderBanner called but div ${DD.divId} is not in DOM`), void this.clearKeptBanner(DD);
        const sD = kD.getBoundingClientRect(),
          UD = window.innerWidth,
          dD = window.innerHeight;
        if (0 === UD || 0 === dD) return console.warn(`AD ${JD}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(DD);
        const uD = {
            x1: nD.d.clamp(sD.left / UD * 100, 0, 100),
            y1: nD.d.clamp(sD.top / dD * 100, 0, 100),
            x2: nD.d.clamp(sD.right / UD * 100, 0, 100),
            y2: nD.d.clamp(sD.bottom / dD * 100, 0, 100)
          },
          pD = this.bannerPlacementByBloxdId.get(JD) === FD,
          zD = this.keptBloxdIds.has(JD) && pD;
        this.keptBloxdIds.delete(JD), this.bannerPlacementByBloxdId.set(JD, FD), this.renderedDivByBloxdId.set(JD, DD.divId), console.log(`AD ${JD}: AdMob renderBanner placementId=${FD}${zD?" (kept ad)":""} box=`, uD), zD || (this.filledPlacements.delete(FD), this.answers.requested(FD, pD && this.loadsAwaitingAnswer.has(FD)), this.loadsAwaitingAnswer.add(FD), (0, qD.d)("site_sdk")), xD.appBridge.emit("ads.showBanner", {
          placementId: FD,
          ...uD
        })
      }
      clearBanner(DD) {
        const JD = (0, fD.e)(DD),
          FD = this.bannerPlacementByBloxdId.get(JD);
        if (void 0 === FD) return;
        const kD = this.renderedDivByBloxdId.get(JD);
        kD === DD.divId ? (console.log(`AD ${JD}: AdMob clearBanner placementId=${FD}`), this.dropBanner(JD, FD)) : console.log(`AD ${JD}: AdMob clearBanner for ${DD.divId} ignored: the slot's banner is ${kD}'s`)
      }
      dropBanner(DD, JD) {
        this.answers.closed(JD, this.loadsAwaitingAnswer.has(JD)), this.bannerPlacementByBloxdId.delete(DD), this.renderedDivByBloxdId.delete(DD), this.keptBloxdIds.delete(DD), this.bannerFirstResponseSeen.delete(JD), this.filledPlacements.delete(JD), xD.appBridge.emit("ads.hideBanner", {
          placementId: JD
        })
      }
      isBannerKept(DD) {
        return this.keptBloxdIds.has((0, fD.e)(DD))
      }
      hideKeepingBanner(DD) {
        const JD = (0, fD.e)(DD),
          FD = this.bannerPlacementByBloxdId.get(JD);
        return !(void 0 === FD || !this.filledPlacements.has(FD) || !xD.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(JD), console.log(`AD ${JD}: AdMob hides its banner, keeping the ad, placementId=${FD}`), xD.appBridge.emit("ads.hideBanner", {
          placementId: FD,
          keep: !0
        }), !0)
      }
      clearKeptBanner(DD) {
        const JD = (0, fD.e)(DD),
          FD = this.bannerPlacementByBloxdId.get(JD);
        this.keptBloxdIds.has(JD) && void 0 !== FD && (console.log(`AD ${JD}: AdMob drops its kept ad, placementId=${FD}`), this.dropBanner(JD, FD))
      }
      isPlacementKept(DD) {
        for (const JD of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(JD) === DD) return !0;
        return !1
      }
      isPlacementUp(DD) {
        for (const JD of this.bannerPlacementByBloxdId.values())
          if (JD === DD) return !0;
        return !1
      }
      dropKeptAdsOf(DD, JD) {
        for (const FD of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(FD) === DD && (console.log(`AD ${FD}: AdMob drops its kept ad (${JD}), placementId=${DD}`), this.dropBanner(FD, DD))
      }
      canShowBloxdAd(DD) {
        return !1
      }
    }
  },
  9666: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      d: () => sD
    });
    let kD = null;

    function sD(DD) {
      kD = DD
    }

    function UD(DD) {
      return null !== kD && kD(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);