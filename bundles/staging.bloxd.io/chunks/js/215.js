export const id = 215;
export const ids = [215];
export const modules = {
  10218: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      AdMobSdkAdaptor: () => fO
    });
    var TO = MO(1774),
      SO = MO(13),
      HO = MO(7201),
      IO = MO(2256),
      uO = MO(2301),
      kO = MO(854),
      aO = MO(10226),
      QO = MO(1966),
      LO = MO(1981),
      gO = MO(1972);

    function zO(OO, DO, MO) {
      try {
        (0, LO.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: OO,
          durationMs: (0, gO.c)(DO, kO.ob),
          ...void 0 !== MO && {
            elementValue: MO
          },
          ...(0, QO.e)()
        })
      } catch (TO) {
        console.error("App ad milestones failed:", TO)
      }
    }
    const EO = new Set(["busy", "unsupported", "notInApp"]);
    const PO = [];
    let xO = !1;

    function XO(OO) {
      const DO = PO.find((DO => DO.requestName === OO));
      void 0 === DO || DO.opened || (DO.opened = !0, zO("app_ad_opened", performance.now() - DO.requestedAtMs))
    }

    function pO(OO, DO, MO, TO, SO) {
      const HO = performance.now();
      queueMicrotask((() => {
        ! function(OO, DO, MO, TO, SO, HO) {
          zO("app_ad_requested", MO, OO), xO || (xO = !0, (0, IO.observeAppRequestProgress)(XO));
          const kO = {
            requestName: DO,
            requestedAtMs: MO,
            opened: !1
          };
          PO.push(kO);
          let aO = !1;
          const QO = () => {
            !aO && document.hidden && (aO = !0, zO("app_ad_hidden_proxy", performance.now() - MO))
          };
          document.addEventListener("visibilitychange", QO);
          let LO = "error";
          TO.then((OO => {
            LO = HO(OO), wO(kO, QO)
          }), (OO => {
            LO = function(OO) {
              return OO instanceof uO.e ? "timeout" === OO.code ? "timeout" : EO.has(OO.code) ? "refused" : "error" : "error"
            }(OO), wO(kO, QO)
          })), SO.finally((() => {
            zO("app_ad_closed", performance.now() - MO, LO)
          }))
        }(OO, DO, HO, MO, TO, SO)
      }))
    }

    function wO(OO, DO) {
      document.removeEventListener("visibilitychange", DO), PO.splice(PO.indexOf(OO), 1)
    }(0, aO.e)((function(OO) {
      return PO.some((DO => DO.opened || OO - DO.requestedAtMs < 15e3))
    }));
    var CO = MO(761),
      ZO = MO(6457),
      KO = MO(390),
      UO = MO(2324);
    const sO = Math.random() < .25,
      AO = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      RO = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      jO = new Set(kO.d);
    class eO {
      constructor(OO) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [DO, MO] of Object.entries(OO)) void 0 !== MO && this.slotByPlacement.set(MO, DO)
      }
      requested(OO, DO) {
        DO ? this.xL(OO, "load", "superseded", null) : this.lastEventAtMs.set(OO, performance.now())
      }
      closed(OO, DO) {
        DO && this.xL(OO, "load", "closed", null)
      }
      answered(OO, DO, MO, TO) {
        let {
          answersLoad: SO,
          up: HO,
          LL: IO
        } = DO;
        if (!HO && !SO) return;
        let uO = "refresh";
        HO ? SO ? uO = "load" : IO && (uO = "hidden") : uO = "late";
        const kO = function(OO, DO) {
          var MO, TO;
          if (OO) return "filled";
          if (null === DO) return "other";
          if (AO.has(DO)) return "kept_dropped";
          const SO = null === (MO = RO.exec(DO)) || void 0 === MO || null === (TO = MO[1]) || void 0 === TO ? void 0 : TO.replaceAll("-", "_");
          return void 0 !== SO && jO.has(SO) ? SO : "other"
        }(MO, TO);
        this.xL(OO, uO, kO, TO), this.lastEventAtMs.set(OO, performance.now())
      }
      xL(OO, DO, TO, SO) {
        const HO = this.slotByPlacement.get(OO);
        var IO, uO;
        if (sO && void 0 !== HO) try {
          var aO;
          const zO = performance.now();
          (0, LO.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, gO.c)(zO - (null !== (aO = this.lastEventAtMs.get(OO)) && void 0 !== aO ? aO : zO), kO.ob),
            elementValue: `${HO}:${DO}:${TO}`,
            ...(0, QO.e)()
          }), null !== SO && "kept_dropped" !== TO && (IO = `${HO}_${TO}`, uO = SO, Promise.resolve().then((() => MO(2386))).then((OO => {
            let {
              reportClientError: DO
            } = OO;
            DO("app_banner", uO, IO, !1, 3)
          }), (OO => {
            console.warn("App banner answers: couldn't load the error reporter", OO)
          })))
        } catch (zO) {
          console.warn("App banner answers failed:", zO)
        }
      }
    }
    var yO = MO(5607);
    const iO = [{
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
      YO = new Map([
        ["leaderboard_3", .01]
      ]);
    const WO = {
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
    class fO extends TO.d {
      constructor(OO) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = WO[OO], this.answers = new eO(this.adUnitIds.banners), (0, IO.observeAppRequestProgress)((OO => {
          const DO = this.unsettledInterstitials[0];
          var MO;
          "ads.showInterstitial" !== OO || void 0 === DO || DO.opened || (DO.opened = !0, null === (MO = DO.onCovers) || void 0 === MO || MO.call(DO))
        })), IO.appBridge.on("ads.bannerStatus", (OO => {
          let {
            placementId: DO,
            shown: MO,
            error: TO
          } = OO;
          const SO = this.loadsAwaitingAnswer.delete(DO),
            HO = this.isPlacementUp(DO);
          if (this.answers.answered(DO, {
              answersLoad: SO,
              up: HO,
              LL: this.isPlacementKept(DO)
            }, MO, TO), !this.isPlacementUp(DO)) return SO && (0, UO.l)(MO), void console.debug(`AD ${DO}: AdMob banner report for a banner no longer up, ignored: shown=${MO} ${TO}`);
          const IO = !this.bannerFirstResponseSeen.has(DO);
          this.bannerFirstResponseSeen.add(DO), MO ? this.filledPlacements.add(DO) : (this.filledPlacements.delete(DO), this.dropKeptAdsOf(DO, TO)), IO ? ((0, UO.l)(MO), MO ? console.log(`AD ${DO}: AdMob banner loaded`) : console.warn(`AD ${DO}: AdMob banner failed to load: ${TO}`)) : MO || console.warn(`AD ${DO}: AdMob banner not shown after its first load: ${TO}`)
        }))
      }
      static async setup() {
        const OO = "mobileIos" === CO.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${OO}`), new fO(OO)
      }
      muteGameDuring(OO) {
        return this.fullScreenAdsInFlight++, SO.e.set({
          soundOnFromAd: !1
        }), OO.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (SO.e.set({
            soundOnFromAd: !0
          }), HO.d.recoverAudio())
        }))
      }
      playRewarded(OO, DO) {
        const MO = this.adUnitIds.rewarded,
          TO = IO.appBridge.request("ads.showRewarded", {
            placementId: MO
          });
        pO("rewarded", "ads.showRewarded", TO, this.muteGameDuring(TO).then((MO => {
          let {
            rewarded: TO
          } = MO;
          TO ? OO() : DO()
        }), (OO => {
          console.warn(`AD ${MO}: AdMob rewarded failed:`, OO), DO()
        })), (OO => {
          let {
            rewarded: DO
          } = OO;
          return DO ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(OO, DO, MO) {
        const TO = this.adUnitIds.interstitial,
          SO = {
            onCovers: MO,
            opened: !1
          };
        this.unsettledInterstitials.push(SO);
        const HO = IO.appBridge.request("ads.showInterstitial", {
            placementId: TO
          }),
          uO = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(SO), 1)
          };
        HO.then(uO, uO);
        pO(DO, "ads.showInterstitial", HO, this.muteGameDuring(HO).then((() => {
          OO()
        }), (DO => {
          console.warn(`AD ${TO}: AdMob interstitial failed:`, DO), OO()
        })), (OO => {
          let {
            shown: DO
          } = OO;
          return DO ? "shown" : "not_shown"
        }))
      }
      renderBanner(OO) {
        const DO = (0, ZO.c)(OO),
          MO = this.adUnitIds.banners[DO];
        if (void 0 === MO) return;
        const TO = document.getElementById(OO.divId);
        if (!TO) return console.warn(`AD ${DO}: AdMob renderBanner called but div ${OO.divId} is not in DOM`), void this.clearKeptBanner(OO);
        const SO = TO.getBoundingClientRect(),
          HO = window.innerWidth,
          uO = window.innerHeight;
        if (0 === HO || 0 === uO) return console.warn(`AD ${DO}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(OO);
        const kO = function(OO, DO, MO) {
          var TO;
          const SO = 1 + (null !== (TO = YO.get(OO)) && void 0 !== TO ? TO : 0);
          return iO.filter((OO => (0, yO.e)(OO, DO * SO, MO * SO)))
        }(DO, SO.width, SO.height);
        if (0 === kO.length) {
          console.log(`AD ${DO}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${SO.width}x${SO.height} slot`);
          const OO = this.bannerPlacementByBloxdId.get(DO);
          return void(void 0 !== OO && this.dropBanner(DO, OO))
        }
        const aO = {
            x1: KO.e.clamp(SO.left / HO * 100, 0, 100),
            y1: KO.e.clamp(SO.top / uO * 100, 0, 100),
            x2: KO.e.clamp(SO.right / HO * 100, 0, 100),
            y2: KO.e.clamp(SO.bottom / uO * 100, 0, 100)
          },
          QO = this.bannerPlacementByBloxdId.get(DO) === MO,
          LO = this.keptBloxdIds.has(DO) && QO;
        this.keptBloxdIds.delete(DO), this.bannerPlacementByBloxdId.set(DO, MO), this.renderedDivByBloxdId.set(DO, OO.divId), console.log(`AD ${DO}: AdMob renderBanner placementId=${MO}${LO?" (kept ad)":""} box=`, aO, "sizes=", kO), LO || (this.filledPlacements.delete(MO), this.answers.requested(MO, QO && this.loadsAwaitingAnswer.has(MO)), this.loadsAwaitingAnswer.add(MO), (0, UO.j)("site_sdk")), IO.appBridge.emit("ads.showBanner", {
          placementId: MO,
          ...aO,
          sizes: kO
        })
      }
      clearBanner(OO) {
        const DO = (0, ZO.c)(OO),
          MO = this.bannerPlacementByBloxdId.get(DO);
        if (void 0 === MO) return;
        const TO = this.renderedDivByBloxdId.get(DO);
        TO === OO.divId ? (console.log(`AD ${DO}: AdMob clearBanner placementId=${MO}`), this.dropBanner(DO, MO)) : console.log(`AD ${DO}: AdMob clearBanner for ${OO.divId} ignored: the slot's banner is ${TO}'s`)
      }
      dropBanner(OO, DO) {
        this.answers.closed(DO, this.loadsAwaitingAnswer.has(DO)), this.bannerPlacementByBloxdId.delete(OO), this.renderedDivByBloxdId.delete(OO), this.keptBloxdIds.delete(OO), this.bannerFirstResponseSeen.delete(DO), this.filledPlacements.delete(DO), IO.appBridge.emit("ads.hideBanner", {
          placementId: DO
        })
      }
      isBannerKept(OO) {
        return this.keptBloxdIds.has((0, ZO.c)(OO))
      }
      hideKeepingBanner(OO) {
        const DO = (0, ZO.c)(OO),
          MO = this.bannerPlacementByBloxdId.get(DO);
        return !(void 0 === MO || !this.filledPlacements.has(MO) || !IO.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(DO), console.log(`AD ${DO}: AdMob hides its banner, keeping the ad, placementId=${MO}`), IO.appBridge.emit("ads.hideBanner", {
          placementId: MO,
          keep: !0
        }), !0)
      }
      clearKeptBanner(OO) {
        const DO = (0, ZO.c)(OO),
          MO = this.bannerPlacementByBloxdId.get(DO);
        this.keptBloxdIds.has(DO) && void 0 !== MO && (console.log(`AD ${DO}: AdMob drops its kept ad, placementId=${MO}`), this.dropBanner(DO, MO))
      }
      isPlacementKept(OO) {
        for (const DO of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(DO) === OO) return !0;
        return !1
      }
      isPlacementUp(OO) {
        for (const DO of this.bannerPlacementByBloxdId.values())
          if (DO === OO) return !0;
        return !1
      }
      dropKeptAdsOf(OO, DO) {
        for (const MO of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(MO) === OO && (console.log(`AD ${MO}: AdMob drops its kept ad (${DO}), placementId=${OO}`), this.dropBanner(MO, OO))
      }
      canShowBloxdAd(OO) {
        return !1
      }
    }
  },
  10226: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      e: () => SO
    });
    let TO = null;

    function SO(OO) {
      TO = OO
    }

    function HO(OO) {
      return null !== TO && TO(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);