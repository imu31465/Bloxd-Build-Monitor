export const id = 207;
export const ids = [207];
export const modules = {
  10039: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      AdMobSdkAdaptor: () => VI
    });
    var pI = iI(1827),
      rI = iI(12),
      mI = iI(7273),
      EI = iI(2358),
      gI = iI(2387),
      wI = iI(946),
      MI = iI(10042),
      uI = iI(2051),
      xI = iI(2063),
      kI = iI(2054);

    function eI(II, JI, iI) {
      try {
        (0, xI.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: II,
          durationMs: (0, kI.c)(JI, wI.kb),
          ...void 0 !== iI && {
            elementValue: iI
          },
          ...(0, uI.d)()
        })
      } catch (pI) {
        console.error("App ad milestones failed:", pI)
      }
    }
    const PI = new Set(["busy", "unsupported", "notInApp"]);
    const DI = [];
    let LI = !1;

    function XI(II) {
      const JI = DI.find((JI => JI.requestName === II));
      void 0 === JI || JI.opened || (JI.opened = !0, eI("app_ad_opened", performance.now() - JI.requestedAtMs))
    }

    function HI(II, JI, iI, pI, rI) {
      const mI = performance.now();
      queueMicrotask((() => {
        ! function(II, JI, iI, pI, rI, mI) {
          eI("app_ad_requested", iI, II), LI || (LI = !0, (0, EI.observeAppRequestProgress)(XI));
          const wI = {
            requestName: JI,
            requestedAtMs: iI,
            opened: !1
          };
          DI.push(wI);
          let MI = !1;
          const uI = () => {
            !MI && document.hidden && (MI = !0, eI("app_ad_hidden_proxy", performance.now() - iI))
          };
          document.addEventListener("visibilitychange", uI);
          let xI = "error";
          pI.then((II => {
            xI = mI(II), qI(wI, uI)
          }), (II => {
            xI = function(II) {
              return II instanceof gI.b ? "timeout" === II.code ? "timeout" : PI.has(II.code) ? "refused" : "error" : "error"
            }(II), qI(wI, uI)
          })), rI.finally((() => {
            eI("app_ad_closed", performance.now() - iI, xI)
          }))
        }(II, JI, mI, iI, pI, rI)
      }))
    }

    function qI(II, JI) {
      document.removeEventListener("visibilitychange", JI), DI.splice(DI.indexOf(II), 1)
    }(0, MI.h)((function(II) {
      return DI.some((JI => JI.opened || II - JI.requestedAtMs < 15e3))
    }));
    var hI = iI(870),
      ZI = iI(6548),
      KI = iI(468),
      yI = iI(2407);
    const cI = Math.random() < .25,
      nI = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      CI = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      FI = new Set(wI.e);
    class NI {
      constructor(II) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [JI, iI] of Object.entries(II)) void 0 !== iI && this.slotByPlacement.set(iI, JI)
      }
      requested(II, JI) {
        JI ? this.qx(II, "load", "superseded", null) : this.lastEventAtMs.set(II, performance.now())
      }
      closed(II, JI) {
        JI && this.qx(II, "load", "closed", null)
      }
      answered(II, JI, iI, pI) {
        let {
          answersLoad: rI,
          up: mI,
          Px: EI
        } = JI;
        if (!mI && !rI) return;
        let gI = "refresh";
        mI ? rI ? gI = "load" : EI && (gI = "hidden") : gI = "late";
        const wI = function(II, JI) {
          var iI, pI;
          if (II) return "filled";
          if (null === JI) return "other";
          if (nI.has(JI)) return "kept_dropped";
          const rI = null === (iI = CI.exec(JI)) || void 0 === iI || null === (pI = iI[1]) || void 0 === pI ? void 0 : pI.replaceAll("-", "_");
          return void 0 !== rI && FI.has(rI) ? rI : "other"
        }(iI, pI);
        this.qx(II, gI, wI, pI), this.lastEventAtMs.set(II, performance.now())
      }
      qx(II, JI, pI, rI) {
        const mI = this.slotByPlacement.get(II);
        var EI, gI;
        if (cI && void 0 !== mI) try {
          var MI;
          const eI = performance.now();
          (0, xI.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, kI.c)(eI - (null !== (MI = this.lastEventAtMs.get(II)) && void 0 !== MI ? MI : eI), wI.kb),
            elementValue: `${mI}:${JI}:${pI}`,
            ...(0, uI.d)()
          }), null !== rI && "kept_dropped" !== pI && (EI = `${mI}_${pI}`, gI = rI, Promise.resolve().then((() => iI(2462))).then((II => {
            let {
              reportClientError: JI
            } = II;
            JI("app_banner", gI, EI, !1, 3)
          }), (II => {
            console.warn("App banner answers: couldn't load the error reporter", II)
          })))
        } catch (eI) {
          console.warn("App banner answers failed:", eI)
        }
      }
    }
    const AI = {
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
    class VI extends pI.e {
      constructor(II) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = AI[II], this.answers = new NI(this.adUnitIds.banners), (0, EI.observeAppRequestProgress)((II => {
          const JI = this.unsettledInterstitials[0];
          var iI;
          "ads.showInterstitial" !== II || void 0 === JI || JI.opened || (JI.opened = !0, null === (iI = JI.onCovers) || void 0 === iI || iI.call(JI))
        })), EI.appBridge.on("ads.bannerStatus", (II => {
          let {
            placementId: JI,
            shown: iI,
            error: pI
          } = II;
          const rI = this.loadsAwaitingAnswer.delete(JI),
            mI = this.isPlacementUp(JI);
          if (this.answers.answered(JI, {
              answersLoad: rI,
              up: mI,
              Px: this.isPlacementKept(JI)
            }, iI, pI), !this.isPlacementUp(JI)) return rI && (0, yI.n)(iI), void console.debug(`AD ${JI}: AdMob banner report for a banner no longer up, ignored: shown=${iI} ${pI}`);
          const EI = !this.bannerFirstResponseSeen.has(JI);
          this.bannerFirstResponseSeen.add(JI), iI ? this.filledPlacements.add(JI) : (this.filledPlacements.delete(JI), this.dropKeptAdsOf(JI, pI)), EI ? ((0, yI.n)(iI), iI ? console.log(`AD ${JI}: AdMob banner loaded`) : console.warn(`AD ${JI}: AdMob banner failed to load: ${pI}`)) : iI || console.warn(`AD ${JI}: AdMob banner not shown after its first load: ${pI}`)
        }))
      }
      static async setup() {
        const II = "mobileIos" === hI.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${II}`), new VI(II)
      }
      muteGameDuring(II) {
        return this.fullScreenAdsInFlight++, rI.d.set({
          soundOnFromAd: !1
        }), II.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (rI.d.set({
            soundOnFromAd: !0
          }), mI.b.recoverAudio())
        }))
      }
      playRewarded(II, JI) {
        const iI = this.adUnitIds.rewarded,
          pI = EI.appBridge.request("ads.showRewarded", {
            placementId: iI
          });
        HI("rewarded", "ads.showRewarded", pI, this.muteGameDuring(pI).then((iI => {
          let {
            rewarded: pI
          } = iI;
          pI ? II() : JI()
        }), (II => {
          console.warn(`AD ${iI}: AdMob rewarded failed:`, II), JI()
        })), (II => {
          let {
            rewarded: JI
          } = II;
          return JI ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(II, JI, iI) {
        const pI = this.adUnitIds.interstitial,
          rI = {
            onCovers: iI,
            opened: !1
          };
        this.unsettledInterstitials.push(rI);
        const mI = EI.appBridge.request("ads.showInterstitial", {
            placementId: pI
          }),
          gI = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(rI), 1)
          };
        mI.then(gI, gI);
        HI(JI, "ads.showInterstitial", mI, this.muteGameDuring(mI).then((() => {
          II()
        }), (JI => {
          console.warn(`AD ${pI}: AdMob interstitial failed:`, JI), II()
        })), (II => {
          let {
            shown: JI
          } = II;
          return JI ? "shown" : "not_shown"
        }))
      }
      renderBanner(II) {
        const JI = (0, ZI.e)(II),
          iI = this.adUnitIds.banners[JI];
        if (void 0 === iI) return;
        const pI = document.getElementById(II.divId);
        if (!pI) return console.warn(`AD ${JI}: AdMob renderBanner called but div ${II.divId} is not in DOM`), void this.clearKeptBanner(II);
        const rI = pI.getBoundingClientRect(),
          mI = window.innerWidth,
          gI = window.innerHeight;
        if (0 === mI || 0 === gI) return console.warn(`AD ${JI}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(II);
        const wI = {
            x1: KI.d.clamp(rI.left / mI * 100, 0, 100),
            y1: KI.d.clamp(rI.top / gI * 100, 0, 100),
            x2: KI.d.clamp(rI.right / mI * 100, 0, 100),
            y2: KI.d.clamp(rI.bottom / gI * 100, 0, 100)
          },
          MI = this.bannerPlacementByBloxdId.get(JI) === iI,
          uI = this.keptBloxdIds.has(JI) && MI;
        this.keptBloxdIds.delete(JI), this.bannerPlacementByBloxdId.set(JI, iI), this.renderedDivByBloxdId.set(JI, II.divId), console.log(`AD ${JI}: AdMob renderBanner placementId=${iI}${uI?" (kept ad)":""} box=`, wI), uI || (this.filledPlacements.delete(iI), this.answers.requested(iI, MI && this.loadsAwaitingAnswer.has(iI)), this.loadsAwaitingAnswer.add(iI), (0, yI.k)("site_sdk")), EI.appBridge.emit("ads.showBanner", {
          placementId: iI,
          ...wI
        })
      }
      clearBanner(II) {
        const JI = (0, ZI.e)(II),
          iI = this.bannerPlacementByBloxdId.get(JI);
        if (void 0 === iI) return;
        const pI = this.renderedDivByBloxdId.get(JI);
        pI === II.divId ? (console.log(`AD ${JI}: AdMob clearBanner placementId=${iI}`), this.dropBanner(JI, iI)) : console.log(`AD ${JI}: AdMob clearBanner for ${II.divId} ignored: the slot's banner is ${pI}'s`)
      }
      dropBanner(II, JI) {
        this.answers.closed(JI, this.loadsAwaitingAnswer.has(JI)), this.bannerPlacementByBloxdId.delete(II), this.renderedDivByBloxdId.delete(II), this.keptBloxdIds.delete(II), this.bannerFirstResponseSeen.delete(JI), this.filledPlacements.delete(JI), EI.appBridge.emit("ads.hideBanner", {
          placementId: JI
        })
      }
      isBannerKept(II) {
        return this.keptBloxdIds.has((0, ZI.e)(II))
      }
      hideKeepingBanner(II) {
        const JI = (0, ZI.e)(II),
          iI = this.bannerPlacementByBloxdId.get(JI);
        return !(void 0 === iI || !this.filledPlacements.has(iI) || !EI.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(JI), console.log(`AD ${JI}: AdMob hides its banner, keeping the ad, placementId=${iI}`), EI.appBridge.emit("ads.hideBanner", {
          placementId: iI,
          keep: !0
        }), !0)
      }
      clearKeptBanner(II) {
        const JI = (0, ZI.e)(II),
          iI = this.bannerPlacementByBloxdId.get(JI);
        this.keptBloxdIds.has(JI) && void 0 !== iI && (console.log(`AD ${JI}: AdMob drops its kept ad, placementId=${iI}`), this.dropBanner(JI, iI))
      }
      isPlacementKept(II) {
        for (const JI of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(JI) === II) return !0;
        return !1
      }
      isPlacementUp(II) {
        for (const JI of this.bannerPlacementByBloxdId.values())
          if (JI === II) return !0;
        return !1
      }
      dropKeptAdsOf(II, JI) {
        for (const iI of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(iI) === II && (console.log(`AD ${iI}: AdMob drops its kept ad (${JI}), placementId=${II}`), this.dropBanner(iI, II))
      }
      canShowBloxdAd(II) {
        return !1
      }
    }
  },
  10042: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => rI
    });
    let pI = null;

    function rI(II) {
      pI = II
    }

    function mI(II) {
      return null !== pI && pI(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);