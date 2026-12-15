export const id = 195;
export const ids = [195];
export const modules = {
  9337: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      AdMobSdkAdaptor: () => jO
    });
    var kO = EO(1608),
      LO = EO(21),
      zO = EO(6704),
      nO = EO(2096),
      dO = EO(2126),
      BO = EO(803),
      HO = EO(9346),
      QO = EO(1796),
      hO = EO(1807),
      VO = EO(1801);

    function tO(OO, yO, EO) {
      try {
        (0, hO.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: OO,
          durationMs: (0, VO.c)(yO, BO.ib),
          ...void 0 !== EO && {
            elementValue: EO
          },
          ...(0, QO.d)()
        })
      } catch (kO) {
        console.error("App ad milestones failed:", kO)
      }
    }
    const gO = new Set(["busy", "unsupported", "notInApp"]);
    const wO = [];
    let bO = !1;

    function DO(OO) {
      const yO = wO.find((yO => yO.requestName === OO));
      void 0 === yO || yO.opened || (yO.opened = !0, tO("app_ad_opened", performance.now() - yO.requestedAtMs))
    }

    function UO(OO, yO, EO, kO, LO) {
      const zO = performance.now();
      queueMicrotask((() => {
        ! function(OO, yO, EO, kO, LO, zO) {
          tO("app_ad_requested", EO, OO), bO || (bO = !0, (0, nO.observeAppRequestProgress)(DO));
          const BO = {
            requestName: yO,
            requestedAtMs: EO,
            opened: !1
          };
          wO.push(BO);
          let HO = !1;
          const QO = () => {
            !HO && document.hidden && (HO = !0, tO("app_ad_hidden_proxy", performance.now() - EO))
          };
          document.addEventListener("visibilitychange", QO);
          let hO = "error";
          kO.then((OO => {
            hO = zO(OO), RO(BO, QO)
          }), (OO => {
            hO = function(OO) {
              return OO instanceof dO.d ? "timeout" === OO.code ? "timeout" : gO.has(OO.code) ? "refused" : "error" : "error"
            }(OO), RO(BO, QO)
          })), LO.finally((() => {
            tO("app_ad_closed", performance.now() - EO, hO)
          }))
        }(OO, yO, zO, EO, kO, LO)
      }))
    }

    function RO(OO, yO) {
      document.removeEventListener("visibilitychange", yO), wO.splice(wO.indexOf(OO), 1)
    }(0, HO.e)((function(OO) {
      return wO.some((yO => yO.opened || OO - yO.requestedAtMs < 15e3))
    }));
    var KO = EO(741),
      cO = EO(6029),
      FO = EO(404),
      fO = EO(2145);
    const GO = Math.random() < .25,
      ZO = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      vO = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      JO = new Set(BO.d);
    class pO {
      constructor(OO) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [yO, EO] of Object.entries(OO)) void 0 !== EO && this.slotByPlacement.set(EO, yO)
      }
      requested(OO, yO) {
        yO ? this.Dh(OO, "load", "superseded", null) : this.lastEventAtMs.set(OO, performance.now())
      }
      closed(OO, yO) {
        yO && this.Dh(OO, "load", "closed", null)
      }
      answered(OO, yO, EO, kO) {
        let {
          answersLoad: LO,
          up: zO,
          hh: nO
        } = yO;
        if (!zO && !LO) return;
        let dO = "refresh";
        zO ? LO ? dO = "load" : nO && (dO = "hidden") : dO = "late";
        const BO = function(OO, yO) {
          var EO, kO;
          if (OO) return "filled";
          if (null === yO) return "other";
          if (ZO.has(yO)) return "kept_dropped";
          const LO = null === (EO = vO.exec(yO)) || void 0 === EO || null === (kO = EO[1]) || void 0 === kO ? void 0 : kO.replaceAll("-", "_");
          return void 0 !== LO && JO.has(LO) ? LO : "other"
        }(EO, kO);
        this.Dh(OO, dO, BO, kO), this.lastEventAtMs.set(OO, performance.now())
      }
      Dh(OO, yO, kO, LO) {
        const zO = this.slotByPlacement.get(OO);
        var nO, dO;
        if (GO && void 0 !== zO) try {
          var HO;
          const tO = performance.now();
          (0, hO.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, VO.c)(tO - (null !== (HO = this.lastEventAtMs.get(OO)) && void 0 !== HO ? HO : tO), BO.ib),
            elementValue: `${zO}:${yO}:${kO}`,
            ...(0, QO.d)()
          }), null !== LO && "kept_dropped" !== kO && (nO = `${zO}_${kO}`, dO = LO, Promise.resolve().then((() => EO(2195))).then((OO => {
            let {
              reportClientError: yO
            } = OO;
            yO("app_banner", dO, nO, !1, 3)
          }), (OO => {
            console.warn("App banner answers: couldn't load the error reporter", OO)
          })))
        } catch (tO) {
          console.warn("App banner answers failed:", tO)
        }
      }
    }
    const mO = {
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
    class jO extends kO.c {
      constructor(OO) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.adUnitIds = mO[OO], this.answers = new pO(this.adUnitIds.banners), nO.appBridge.on("ads.bannerStatus", (OO => {
          let {
            placementId: yO,
            shown: EO,
            error: kO
          } = OO;
          const LO = this.loadsAwaitingAnswer.delete(yO),
            zO = this.isPlacementUp(yO);
          if (this.answers.answered(yO, {
              answersLoad: LO,
              up: zO,
              hh: this.isPlacementKept(yO)
            }, EO, kO), !this.isPlacementUp(yO)) return LO && (0, fO.h)(EO), void console.debug(`AD ${yO}: AdMob banner report for a banner no longer up, ignored: shown=${EO} ${kO}`);
          const nO = !this.bannerFirstResponseSeen.has(yO);
          this.bannerFirstResponseSeen.add(yO), EO ? this.filledPlacements.add(yO) : (this.filledPlacements.delete(yO), this.dropKeptAdsOf(yO, kO)), nO ? ((0, fO.h)(EO), EO ? console.log(`AD ${yO}: AdMob banner loaded`) : console.warn(`AD ${yO}: AdMob banner failed to load: ${kO}`)) : EO || console.warn(`AD ${yO}: AdMob banner not shown after its first load: ${kO}`)
        }))
      }
      static async setup() {
        const OO = "mobileIos" === KO.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${OO}`), new jO(OO)
      }
      muteGameDuring(OO) {
        return this.fullScreenAdsInFlight++, LO.e.set({
          soundOnFromAd: !1
        }), OO.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (LO.e.set({
            soundOnFromAd: !0
          }), zO.b.recoverAudio())
        }))
      }
      playRewarded(OO, yO) {
        const EO = this.adUnitIds.rewarded,
          kO = nO.appBridge.request("ads.showRewarded", {
            placementId: EO
          });
        UO("rewarded", "ads.showRewarded", kO, this.muteGameDuring(kO).then((EO => {
          let {
            rewarded: kO
          } = EO;
          kO ? OO() : yO()
        }), (OO => {
          console.warn(`AD ${EO}: AdMob rewarded failed:`, OO), yO()
        })), (OO => {
          let {
            rewarded: yO
          } = OO;
          return yO ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(OO, yO) {
        const EO = this.adUnitIds.interstitial,
          kO = nO.appBridge.request("ads.showInterstitial", {
            placementId: EO
          });
        UO(yO, "ads.showInterstitial", kO, this.muteGameDuring(kO).then((() => {
          OO()
        }), (yO => {
          console.warn(`AD ${EO}: AdMob interstitial failed:`, yO), OO()
        })), (OO => {
          let {
            shown: yO
          } = OO;
          return yO ? "shown" : "not_shown"
        }))
      }
      renderBanner(OO) {
        const yO = (0, cO.e)(OO),
          EO = this.adUnitIds.banners[yO];
        if (void 0 === EO) return;
        const kO = document.getElementById(OO.divId);
        if (!kO) return console.warn(`AD ${yO}: AdMob renderBanner called but div ${OO.divId} is not in DOM`), void this.clearKeptBanner(OO);
        const LO = kO.getBoundingClientRect(),
          zO = window.innerWidth,
          dO = window.innerHeight;
        if (0 === zO || 0 === dO) return console.warn(`AD ${yO}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(OO);
        const BO = {
            x1: FO.c.clamp(LO.left / zO * 100, 0, 100),
            y1: FO.c.clamp(LO.top / dO * 100, 0, 100),
            x2: FO.c.clamp(LO.right / zO * 100, 0, 100),
            y2: FO.c.clamp(LO.bottom / dO * 100, 0, 100)
          },
          HO = this.bannerPlacementByBloxdId.get(yO) === EO,
          QO = this.keptBloxdIds.has(yO) && HO;
        this.keptBloxdIds.delete(yO), this.bannerPlacementByBloxdId.set(yO, EO), this.renderedDivByBloxdId.set(yO, OO.divId), console.log(`AD ${yO}: AdMob renderBanner placementId=${EO}${QO?" (kept ad)":""} box=`, BO), QO || (this.filledPlacements.delete(EO), this.answers.requested(EO, HO && this.loadsAwaitingAnswer.has(EO)), this.loadsAwaitingAnswer.add(EO), (0, fO.e)("site_sdk")), nO.appBridge.emit("ads.showBanner", {
          placementId: EO,
          ...BO
        })
      }
      clearBanner(OO) {
        const yO = (0, cO.e)(OO),
          EO = this.bannerPlacementByBloxdId.get(yO);
        if (void 0 === EO) return;
        const kO = this.renderedDivByBloxdId.get(yO);
        kO === OO.divId ? (console.log(`AD ${yO}: AdMob clearBanner placementId=${EO}`), this.dropBanner(yO, EO)) : console.log(`AD ${yO}: AdMob clearBanner for ${OO.divId} ignored: the slot's banner is ${kO}'s`)
      }
      dropBanner(OO, yO) {
        this.answers.closed(yO, this.loadsAwaitingAnswer.has(yO)), this.bannerPlacementByBloxdId.delete(OO), this.renderedDivByBloxdId.delete(OO), this.keptBloxdIds.delete(OO), this.bannerFirstResponseSeen.delete(yO), this.filledPlacements.delete(yO), nO.appBridge.emit("ads.hideBanner", {
          placementId: yO
        })
      }
      isBannerKept(OO) {
        return this.keptBloxdIds.has((0, cO.e)(OO))
      }
      hideKeepingBanner(OO) {
        const yO = (0, cO.e)(OO),
          EO = this.bannerPlacementByBloxdId.get(yO);
        return !(void 0 === EO || !this.filledPlacements.has(EO) || !nO.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(yO), console.log(`AD ${yO}: AdMob hides its banner, keeping the ad, placementId=${EO}`), nO.appBridge.emit("ads.hideBanner", {
          placementId: EO,
          keep: !0
        }), !0)
      }
      clearKeptBanner(OO) {
        const yO = (0, cO.e)(OO),
          EO = this.bannerPlacementByBloxdId.get(yO);
        this.keptBloxdIds.has(yO) && void 0 !== EO && (console.log(`AD ${yO}: AdMob drops its kept ad, placementId=${EO}`), this.dropBanner(yO, EO))
      }
      isPlacementKept(OO) {
        for (const yO of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(yO) === OO) return !0;
        return !1
      }
      isPlacementUp(OO) {
        for (const yO of this.bannerPlacementByBloxdId.values())
          if (yO === OO) return !0;
        return !1
      }
      dropKeptAdsOf(OO, yO) {
        for (const EO of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(EO) === OO && (console.log(`AD ${EO}: AdMob drops its kept ad (${yO}), placementId=${OO}`), this.dropBanner(EO, OO))
      }
      canShowBloxdAd(OO) {
        return !1
      }
    }
  },
  9346: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      e: () => LO
    });
    let kO = null;

    function LO(OO) {
      kO = OO
    }

    function zO(OO) {
      return null !== kO && kO(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);