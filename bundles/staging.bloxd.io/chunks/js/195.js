export const id = 195;
export const ids = [195];
export const modules = {
  9590: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      AdMobSdkAdaptor: () => dY
    });
    var lY = bY(1763),
      HY = bY(16),
      vY = bY(6903),
      qY = bY(2235),
      BY = bY(2274),
      VY = bY(898),
      yY = bY(9594),
      pY = bY(1935),
      ZY = bY(1951),
      fY = bY(1943);

    function CY(YY, QY, bY) {
      try {
        (0, ZY.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: YY,
          durationMs: (0, fY.c)(QY, VY.$),
          ...void 0 !== bY && {
            elementValue: bY
          },
          ...(0, pY.b)()
        })
      } catch (lY) {
        console.error("App ad milestones failed:", lY)
      }
    }
    const oY = new Set(["busy", "unsupported", "notInApp"]);
    const FY = [];
    let xY = !1;

    function KY(YY) {
      const QY = FY.find((QY => QY.requestName === YY));
      void 0 === QY || QY.opened || (QY.opened = !0, CY("app_ad_opened", performance.now() - QY.requestedAtMs))
    }

    function eY(YY, QY, bY, lY, HY) {
      const vY = performance.now();
      queueMicrotask((() => {
        ! function(YY, QY, bY, lY, HY, vY) {
          CY("app_ad_requested", bY, YY), xY || (xY = !0, (0, qY.observeAppRequestProgress)(KY));
          const VY = {
            requestName: QY,
            requestedAtMs: bY,
            opened: !1
          };
          FY.push(VY);
          let yY = !1;
          const pY = () => {
            !yY && document.hidden && (yY = !0, CY("app_ad_hidden_proxy", performance.now() - bY))
          };
          document.addEventListener("visibilitychange", pY);
          let ZY = "error";
          lY.then((YY => {
            ZY = vY(YY), DY(VY, pY)
          }), (YY => {
            ZY = function(YY) {
              return YY instanceof BY.e ? "timeout" === YY.code ? "timeout" : oY.has(YY.code) ? "refused" : "error" : "error"
            }(YY), DY(VY, pY)
          })), HY.finally((() => {
            CY("app_ad_closed", performance.now() - bY, ZY)
          }))
        }(YY, QY, vY, bY, lY, HY)
      }))
    }

    function DY(YY, QY) {
      document.removeEventListener("visibilitychange", QY), FY.splice(FY.indexOf(YY), 1)
    }(0, yY.h)((function(YY) {
      return FY.some((QY => QY.opened || YY - QY.requestedAtMs < 15e3))
    }));
    var GY = bY(802),
      AY = bY(6159),
      LY = bY(446),
      mY = bY(2285);
    const PY = Math.random() < .25,
      rY = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      jY = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      cY = new Set(VY.c);
    class hY {
      constructor(YY) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [QY, bY] of Object.entries(YY)) void 0 !== bY && this.slotByPlacement.set(bY, QY)
      }
      requested(YY, QY) {
        QY ? this.HZ(YY, "load", "superseded", null) : this.lastEventAtMs.set(YY, performance.now())
      }
      closed(YY, QY) {
        QY && this.HZ(YY, "load", "closed", null)
      }
      answered(YY, QY, bY, lY) {
        let {
          answersLoad: HY,
          up: vY,
          kp: qY
        } = QY;
        if (!vY && !HY) return;
        let BY = "refresh";
        vY ? HY ? BY = "load" : qY && (BY = "hidden") : BY = "late";
        const VY = function(YY, QY) {
          var bY, lY;
          if (YY) return "filled";
          if (null === QY) return "other";
          if (rY.has(QY)) return "kept_dropped";
          const HY = null === (bY = jY.exec(QY)) || void 0 === bY || null === (lY = bY[1]) || void 0 === lY ? void 0 : lY.replaceAll("-", "_");
          return void 0 !== HY && cY.has(HY) ? HY : "other"
        }(bY, lY);
        this.HZ(YY, BY, VY, lY), this.lastEventAtMs.set(YY, performance.now())
      }
      HZ(YY, QY, lY, HY) {
        const vY = this.slotByPlacement.get(YY);
        var qY, BY;
        if (PY && void 0 !== vY) try {
          var yY;
          const CY = performance.now();
          (0, ZY.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, fY.c)(CY - (null !== (yY = this.lastEventAtMs.get(YY)) && void 0 !== yY ? yY : CY), VY.$),
            elementValue: `${vY}:${QY}:${lY}`,
            ...(0, pY.b)()
          }), null !== HY && "kept_dropped" !== lY && (qY = `${vY}_${lY}`, BY = HY, Promise.resolve().then((() => bY(2345))).then((YY => {
            let {
              reportClientError: QY
            } = YY;
            QY("app_banner", BY, qY, !1, 3)
          }), (YY => {
            console.warn("App banner answers: couldn't load the error reporter", YY)
          })))
        } catch (CY) {
          console.warn("App banner answers failed:", CY)
        }
      }
    }
    const wY = {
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
    class dY extends lY.b {
      constructor(YY) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.adUnitIds = wY[YY], this.answers = new hY(this.adUnitIds.banners), qY.appBridge.on("ads.bannerStatus", (YY => {
          let {
            placementId: QY,
            shown: bY,
            error: lY
          } = YY;
          const HY = this.loadsAwaitingAnswer.delete(QY),
            vY = this.isPlacementUp(QY);
          if (this.answers.answered(QY, {
              answersLoad: HY,
              up: vY,
              kp: this.isPlacementKept(QY)
            }, bY, lY), !this.isPlacementUp(QY)) return HY && (0, mY.i)(bY), void console.debug(`AD ${QY}: AdMob banner report for a banner no longer up, ignored: shown=${bY} ${lY}`);
          const qY = !this.bannerFirstResponseSeen.has(QY);
          this.bannerFirstResponseSeen.add(QY), bY ? this.filledPlacements.add(QY) : (this.filledPlacements.delete(QY), this.dropKeptAdsOf(QY, lY)), qY ? ((0, mY.i)(bY), bY ? console.log(`AD ${QY}: AdMob banner loaded`) : console.warn(`AD ${QY}: AdMob banner failed to load: ${lY}`)) : bY || console.warn(`AD ${QY}: AdMob banner not shown after its first load: ${lY}`)
        }))
      }
      static async setup() {
        const YY = "mobileIos" === GY.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${YY}`), new dY(YY)
      }
      muteGameDuring(YY) {
        return this.fullScreenAdsInFlight++, HY.d.set({
          soundOnFromAd: !1
        }), YY.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (HY.d.set({
            soundOnFromAd: !0
          }), vY.b.recoverAudio())
        }))
      }
      playRewarded(YY, QY) {
        const bY = this.adUnitIds.rewarded,
          lY = qY.appBridge.request("ads.showRewarded", {
            placementId: bY
          });
        eY("rewarded", "ads.showRewarded", lY, this.muteGameDuring(lY).then((bY => {
          let {
            rewarded: lY
          } = bY;
          lY ? YY() : QY()
        }), (YY => {
          console.warn(`AD ${bY}: AdMob rewarded failed:`, YY), QY()
        })), (YY => {
          let {
            rewarded: QY
          } = YY;
          return QY ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(YY, QY) {
        const bY = this.adUnitIds.interstitial,
          lY = qY.appBridge.request("ads.showInterstitial", {
            placementId: bY
          });
        eY(QY, "ads.showInterstitial", lY, this.muteGameDuring(lY).then((() => {
          YY()
        }), (QY => {
          console.warn(`AD ${bY}: AdMob interstitial failed:`, QY), YY()
        })), (YY => {
          let {
            shown: QY
          } = YY;
          return QY ? "shown" : "not_shown"
        }))
      }
      renderBanner(YY) {
        const QY = (0, AY.b)(YY),
          bY = this.adUnitIds.banners[QY];
        if (void 0 === bY) return;
        const lY = document.getElementById(YY.divId);
        if (!lY) return console.warn(`AD ${QY}: AdMob renderBanner called but div ${YY.divId} is not in DOM`), void this.clearKeptBanner(YY);
        const HY = lY.getBoundingClientRect(),
          vY = window.innerWidth,
          BY = window.innerHeight;
        if (0 === vY || 0 === BY) return console.warn(`AD ${QY}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(YY);
        const VY = {
            x1: LY.d.clamp(HY.left / vY * 100, 0, 100),
            y1: LY.d.clamp(HY.top / BY * 100, 0, 100),
            x2: LY.d.clamp(HY.right / vY * 100, 0, 100),
            y2: LY.d.clamp(HY.bottom / BY * 100, 0, 100)
          },
          yY = this.bannerPlacementByBloxdId.get(QY) === bY,
          pY = this.keptBloxdIds.has(QY) && yY;
        this.keptBloxdIds.delete(QY), this.bannerPlacementByBloxdId.set(QY, bY), this.renderedDivByBloxdId.set(QY, YY.divId), console.log(`AD ${QY}: AdMob renderBanner placementId=${bY}${pY?" (kept ad)":""} box=`, VY), pY || (this.filledPlacements.delete(bY), this.answers.requested(bY, yY && this.loadsAwaitingAnswer.has(bY)), this.loadsAwaitingAnswer.add(bY), (0, mY.g)("site_sdk")), qY.appBridge.emit("ads.showBanner", {
          placementId: bY,
          ...VY
        })
      }
      clearBanner(YY) {
        const QY = (0, AY.b)(YY),
          bY = this.bannerPlacementByBloxdId.get(QY);
        if (void 0 === bY) return;
        const lY = this.renderedDivByBloxdId.get(QY);
        lY === YY.divId ? (console.log(`AD ${QY}: AdMob clearBanner placementId=${bY}`), this.dropBanner(QY, bY)) : console.log(`AD ${QY}: AdMob clearBanner for ${YY.divId} ignored: the slot's banner is ${lY}'s`)
      }
      dropBanner(YY, QY) {
        this.answers.closed(QY, this.loadsAwaitingAnswer.has(QY)), this.bannerPlacementByBloxdId.delete(YY), this.renderedDivByBloxdId.delete(YY), this.keptBloxdIds.delete(YY), this.bannerFirstResponseSeen.delete(QY), this.filledPlacements.delete(QY), qY.appBridge.emit("ads.hideBanner", {
          placementId: QY
        })
      }
      isBannerKept(YY) {
        return this.keptBloxdIds.has((0, AY.b)(YY))
      }
      hideKeepingBanner(YY) {
        const QY = (0, AY.b)(YY),
          bY = this.bannerPlacementByBloxdId.get(QY);
        return !(void 0 === bY || !this.filledPlacements.has(bY) || !qY.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(QY), console.log(`AD ${QY}: AdMob hides its banner, keeping the ad, placementId=${bY}`), qY.appBridge.emit("ads.hideBanner", {
          placementId: bY,
          keep: !0
        }), !0)
      }
      clearKeptBanner(YY) {
        const QY = (0, AY.b)(YY),
          bY = this.bannerPlacementByBloxdId.get(QY);
        this.keptBloxdIds.has(QY) && void 0 !== bY && (console.log(`AD ${QY}: AdMob drops its kept ad, placementId=${bY}`), this.dropBanner(QY, bY))
      }
      isPlacementKept(YY) {
        for (const QY of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(QY) === YY) return !0;
        return !1
      }
      isPlacementUp(YY) {
        for (const QY of this.bannerPlacementByBloxdId.values())
          if (QY === YY) return !0;
        return !1
      }
      dropKeptAdsOf(YY, QY) {
        for (const bY of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(bY) === YY && (console.log(`AD ${bY}: AdMob drops its kept ad (${QY}), placementId=${YY}`), this.dropBanner(bY, YY))
      }
      canShowBloxdAd(YY) {
        return !1
      }
    }
  },
  9594: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      h: () => HY
    });
    let lY = null;

    function HY(YY) {
      lY = YY
    }

    function vY(YY) {
      return null !== lY && lY(YY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);