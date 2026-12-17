export const id = 215;
export const ids = [215];
export const modules = {
  10561: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      AdMobSdkAdaptor: () => YU
    });
    var nU = eU(1818),
      FU = eU(15),
      OU = eU(7363),
      pU = eU(2367),
      KU = eU(2401),
      TU = eU(926),
      wU = eU(10569),
      qU = eU(2008),
      uU = eU(2014),
      AU = eU(2011);

    function lU(UU, jU, eU) {
      try {
        (0, uU.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: UU,
          durationMs: (0, AU.b)(jU, TU.Y),
          ...void 0 !== eU && {
            elementValue: eU
          },
          ...(0, qU.e)()
        })
      } catch (nU) {
        console.error("App ad milestones failed:", nU)
      }
    }
    const JU = new Set(["busy", "unsupported", "notInApp"]);
    const WU = [];
    let aU = !1;

    function zU(UU) {
      const jU = WU.find((jU => jU.requestName === UU));
      void 0 === jU || jU.opened || (jU.opened = !0, lU("app_ad_opened", performance.now() - jU.requestedAtMs))
    }

    function fU(UU, jU, eU, nU, FU) {
      const OU = performance.now();
      queueMicrotask((() => {
        ! function(UU, jU, eU, nU, FU, OU) {
          lU("app_ad_requested", eU, UU), aU || (aU = !0, (0, pU.observeAppRequestProgress)(zU));
          const TU = {
            requestName: jU,
            requestedAtMs: eU,
            opened: !1
          };
          WU.push(TU);
          let wU = !1;
          const qU = () => {
            !wU && document.hidden && (wU = !0, lU("app_ad_hidden_proxy", performance.now() - eU))
          };
          document.addEventListener("visibilitychange", qU);
          let uU = "error";
          nU.then((UU => {
            uU = OU(UU), tU(TU, qU)
          }), (UU => {
            uU = function(UU) {
              return UU instanceof KU.d ? "timeout" === UU.code ? "timeout" : JU.has(UU.code) ? "refused" : "error" : "error"
            }(UU), tU(TU, qU)
          })), FU.finally((() => {
            lU("app_ad_closed", performance.now() - eU, uU)
          }))
        }(UU, jU, OU, eU, nU, FU)
      }))
    }

    function tU(UU, jU) {
      document.removeEventListener("visibilitychange", jU), WU.splice(WU.indexOf(UU), 1)
    }(0, wU.e)((function(UU) {
      return WU.some((jU => jU.opened || UU - jU.requestedAtMs < 15e3))
    }));
    var HU = eU(858),
      DU = eU(6657),
      RU = eU(474),
      LU = eU(2416);
    const SU = Math.random() < .25,
      cU = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      NU = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      XU = new Set(TU.b);
    class oU {
      constructor(UU) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [jU, eU] of Object.entries(UU)) void 0 !== eU && this.slotByPlacement.set(eU, jU)
      }
      requested(UU, jU) {
        jU ? this.Hu(UU, "load", "superseded", null) : this.lastEventAtMs.set(UU, performance.now())
      }
      closed(UU, jU) {
        jU && this.Hu(UU, "load", "closed", null)
      }
      answered(UU, jU, eU, nU) {
        let {
          answersLoad: FU,
          up: OU,
          Wu: pU
        } = jU;
        if (!OU && !FU) return;
        let KU = "refresh";
        OU ? FU ? KU = "load" : pU && (KU = "hidden") : KU = "late";
        const TU = function(UU, jU) {
          var eU, nU;
          if (UU) return "filled";
          if (null === jU) return "other";
          if (cU.has(jU)) return "kept_dropped";
          const FU = null === (eU = NU.exec(jU)) || void 0 === eU || null === (nU = eU[1]) || void 0 === nU ? void 0 : nU.replaceAll("-", "_");
          return void 0 !== FU && XU.has(FU) ? FU : "other"
        }(eU, nU);
        this.Hu(UU, KU, TU, nU), this.lastEventAtMs.set(UU, performance.now())
      }
      Hu(UU, jU, nU, FU) {
        const OU = this.slotByPlacement.get(UU);
        var pU, KU;
        if (SU && void 0 !== OU) try {
          var wU;
          const lU = performance.now();
          (0, uU.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, AU.b)(lU - (null !== (wU = this.lastEventAtMs.get(UU)) && void 0 !== wU ? wU : lU), TU.Y),
            elementValue: `${OU}:${jU}:${nU}`,
            ...(0, qU.e)()
          }), null !== FU && "kept_dropped" !== nU && (pU = `${OU}_${nU}`, KU = FU, Promise.resolve().then((() => eU(2471))).then((UU => {
            let {
              reportClientError: jU
            } = UU;
            jU("app_banner", KU, pU, !1, 3)
          }), (UU => {
            console.warn("App banner answers: couldn't load the error reporter", UU)
          })))
        } catch (lU) {
          console.warn("App banner answers failed:", lU)
        }
      }
    }
    var EU = eU(5803);
    const BU = [{
        width: 300,
        height: 250
      }, {
        width: 728,
        height: 90
      }, {
        width: 320,
        height: 100
      }, {
        width: 468,
        height: 60
      }, {
        width: 320,
        height: 50
      }],
      ZU = new Map([
        ["leaderboard_3", .01]
      ]);
    const rU = {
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
    class YU extends nU.c {
      constructor(UU) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = rU[UU], this.answers = new oU(this.adUnitIds.banners), (0, pU.observeAppRequestProgress)((UU => {
          const jU = this.unsettledInterstitials[0];
          var eU;
          "ads.showInterstitial" !== UU || void 0 === jU || jU.opened || (jU.opened = !0, null === (eU = jU.onCovers) || void 0 === eU || eU.call(jU))
        })), pU.appBridge.on("ads.bannerStatus", (UU => {
          let {
            placementId: jU,
            shown: eU,
            error: nU
          } = UU;
          const FU = this.loadsAwaitingAnswer.delete(jU),
            OU = this.isPlacementUp(jU);
          if (this.answers.answered(jU, {
              answersLoad: FU,
              up: OU,
              Wu: this.isPlacementKept(jU)
            }, eU, nU), !this.isPlacementUp(jU)) return FU && (0, LU.l)(eU), void console.debug(`AD ${jU}: AdMob banner report for a banner no longer up, ignored: shown=${eU} ${nU}`);
          const pU = !this.bannerFirstResponseSeen.has(jU);
          this.bannerFirstResponseSeen.add(jU), eU ? this.filledPlacements.add(jU) : (this.filledPlacements.delete(jU), this.dropKeptAdsOf(jU, nU)), pU ? ((0, LU.l)(eU), eU ? console.log(`AD ${jU}: AdMob banner loaded`) : console.warn(`AD ${jU}: AdMob banner failed to load: ${nU}`)) : eU || console.warn(`AD ${jU}: AdMob banner not shown after its first load: ${nU}`)
        }))
      }
      static async setup() {
        const UU = "mobileIos" === HU.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${UU}`), new YU(UU)
      }
      muteGameDuring(UU) {
        return this.fullScreenAdsInFlight++, FU.e.set({
          soundOnFromAd: !1
        }), UU.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (FU.e.set({
            soundOnFromAd: !0
          }), OU.b.recoverAudio())
        }))
      }
      playRewarded(UU, jU) {
        const eU = this.adUnitIds.rewarded,
          nU = pU.appBridge.request("ads.showRewarded", {
            placementId: eU
          });
        fU("rewarded", "ads.showRewarded", nU, this.muteGameDuring(nU).then((eU => {
          let {
            rewarded: nU
          } = eU;
          nU ? UU() : jU()
        }), (UU => {
          console.warn(`AD ${eU}: AdMob rewarded failed:`, UU), jU()
        })), (UU => {
          let {
            rewarded: jU
          } = UU;
          return jU ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(UU, jU, eU) {
        const nU = this.adUnitIds.interstitial,
          FU = {
            onCovers: eU,
            opened: !1
          };
        this.unsettledInterstitials.push(FU);
        const OU = pU.appBridge.request("ads.showInterstitial", {
            placementId: nU
          }),
          KU = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(FU), 1)
          };
        OU.then(KU, KU);
        fU(jU, "ads.showInterstitial", OU, this.muteGameDuring(OU).then((() => {
          UU()
        }), (jU => {
          console.warn(`AD ${nU}: AdMob interstitial failed:`, jU), UU()
        })), (UU => {
          let {
            shown: jU
          } = UU;
          return jU ? "shown" : "not_shown"
        }))
      }
      renderBanner(UU) {
        const jU = (0, DU.b)(UU),
          eU = this.adUnitIds.banners[jU];
        if (void 0 === eU) return;
        const nU = document.getElementById(UU.divId);
        if (!nU) return console.warn(`AD ${jU}: AdMob renderBanner called but div ${UU.divId} is not in DOM`), void this.clearKeptBanner(UU);
        const FU = nU.getBoundingClientRect(),
          OU = window.innerWidth,
          KU = window.innerHeight;
        if (0 === OU || 0 === KU) return console.warn(`AD ${jU}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(UU);
        const TU = function(UU, jU, eU) {
          var nU;
          const FU = 1 + (null !== (nU = ZU.get(UU)) && void 0 !== nU ? nU : 0);
          return BU.filter((UU => (0, EU.e)(UU, jU * FU, eU * FU)))
        }(jU, FU.width, FU.height);
        if (0 === TU.length) {
          console.log(`AD ${jU}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${FU.width}x${FU.height} slot`);
          const UU = this.bannerPlacementByBloxdId.get(jU);
          return void(void 0 !== UU && this.dropBanner(jU, UU))
        }
        const wU = {
            x1: RU.e.clamp(FU.left / OU * 100, 0, 100),
            y1: RU.e.clamp(FU.top / KU * 100, 0, 100),
            x2: RU.e.clamp(FU.right / OU * 100, 0, 100),
            y2: RU.e.clamp(FU.bottom / KU * 100, 0, 100)
          },
          qU = this.bannerPlacementByBloxdId.get(jU) === eU,
          uU = this.keptBloxdIds.has(jU) && qU;
        this.keptBloxdIds.delete(jU), this.bannerPlacementByBloxdId.set(jU, eU), this.renderedDivByBloxdId.set(jU, UU.divId), console.log(`AD ${jU}: AdMob renderBanner placementId=${eU}${uU?" (kept ad)":""} box=`, wU, "sizes=", TU), uU || (this.filledPlacements.delete(eU), this.answers.requested(eU, qU && this.loadsAwaitingAnswer.has(eU)), this.loadsAwaitingAnswer.add(eU), (0, LU.k)("site_sdk")), pU.appBridge.emit("ads.showBanner", {
          placementId: eU,
          ...wU,
          sizes: TU
        })
      }
      clearBanner(UU) {
        const jU = (0, DU.b)(UU),
          eU = this.bannerPlacementByBloxdId.get(jU);
        if (void 0 === eU) return;
        const nU = this.renderedDivByBloxdId.get(jU);
        nU === UU.divId ? (console.log(`AD ${jU}: AdMob clearBanner placementId=${eU}`), this.dropBanner(jU, eU)) : console.log(`AD ${jU}: AdMob clearBanner for ${UU.divId} ignored: the slot's banner is ${nU}'s`)
      }
      dropBanner(UU, jU) {
        this.answers.closed(jU, this.loadsAwaitingAnswer.has(jU)), this.bannerPlacementByBloxdId.delete(UU), this.renderedDivByBloxdId.delete(UU), this.keptBloxdIds.delete(UU), this.bannerFirstResponseSeen.delete(jU), this.filledPlacements.delete(jU), pU.appBridge.emit("ads.hideBanner", {
          placementId: jU
        })
      }
      isBannerKept(UU) {
        return this.keptBloxdIds.has((0, DU.b)(UU))
      }
      hideKeepingBanner(UU) {
        const jU = (0, DU.b)(UU),
          eU = this.bannerPlacementByBloxdId.get(jU);
        return !(void 0 === eU || !this.filledPlacements.has(eU) || !pU.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(jU), console.log(`AD ${jU}: AdMob hides its banner, keeping the ad, placementId=${eU}`), pU.appBridge.emit("ads.hideBanner", {
          placementId: eU,
          keep: !0
        }), !0)
      }
      clearKeptBanner(UU) {
        const jU = (0, DU.b)(UU),
          eU = this.bannerPlacementByBloxdId.get(jU);
        this.keptBloxdIds.has(jU) && void 0 !== eU && (console.log(`AD ${jU}: AdMob drops its kept ad, placementId=${eU}`), this.dropBanner(jU, eU))
      }
      isPlacementKept(UU) {
        for (const jU of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(jU) === UU) return !0;
        return !1
      }
      isPlacementUp(UU) {
        for (const jU of this.bannerPlacementByBloxdId.values())
          if (jU === UU) return !0;
        return !1
      }
      dropKeptAdsOf(UU, jU) {
        for (const eU of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(eU) === UU && (console.log(`AD ${eU}: AdMob drops its kept ad (${jU}), placementId=${UU}`), this.dropBanner(eU, UU))
      }
      canShowBloxdAd(UU) {
        return !1
      }
    }
  },
  10569: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      e: () => FU
    });
    let nU = null;

    function FU(UU) {
      nU = UU
    }

    function OU(UU) {
      return null !== nU && nU(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);