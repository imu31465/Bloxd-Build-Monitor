export const id = 215;
export const ids = [215];
export const modules = {
  10400: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      AdMobSdkAdaptor: () => Ae
    });
    var Me = Ne(1811),
      qe = Ne(23),
      ye = Ne(7269),
      Ye = Ne(2351),
      te = Ne(2375),
      le = Ne(916),
      se = Ne(10403),
      Qe = Ne(1995),
      xe = Ne(2e3),
      Re = Ne(1998);

    function Le(ee, Pe, Ne) {
      try {
        (0, xe.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ee,
          durationMs: (0, Re.b)(Pe, le.nb),
          ...void 0 !== Ne && {
            elementValue: Ne
          },
          ...(0, Qe.e)()
        })
      } catch (Me) {
        console.error("App ad milestones failed:", Me)
      }
    }
    const me = new Set(["busy", "unsupported", "notInApp"]);
    const he = [];
    let ue = !1;

    function He(ee) {
      const Pe = he.find((Pe => Pe.requestName === ee));
      void 0 === Pe || Pe.opened || (Pe.opened = !0, Le("app_ad_opened", performance.now() - Pe.requestedAtMs))
    }

    function Xe(ee, Pe, Ne, Me, qe) {
      const ye = performance.now();
      queueMicrotask((() => {
        ! function(ee, Pe, Ne, Me, qe, ye) {
          Le("app_ad_requested", Ne, ee), ue || (ue = !0, (0, Ye.observeAppRequestProgress)(He));
          const le = {
            requestName: Pe,
            requestedAtMs: Ne,
            opened: !1
          };
          he.push(le);
          let se = !1;
          const Qe = () => {
            !se && document.hidden && (se = !0, Le("app_ad_hidden_proxy", performance.now() - Ne))
          };
          document.addEventListener("visibilitychange", Qe);
          let xe = "error";
          Me.then((ee => {
            xe = ye(ee), de(le, Qe)
          }), (ee => {
            xe = function(ee) {
              return ee instanceof te.b ? "timeout" === ee.code ? "timeout" : me.has(ee.code) ? "refused" : "error" : "error"
            }(ee), de(le, Qe)
          })), qe.finally((() => {
            Le("app_ad_closed", performance.now() - Ne, xe)
          }))
        }(ee, Pe, ye, Ne, Me, qe)
      }))
    }

    function de(ee, Pe) {
      document.removeEventListener("visibilitychange", Pe), he.splice(he.indexOf(ee), 1)
    }(0, se.f)((function(ee) {
      return he.some((Pe => Pe.opened || ee - Pe.requestedAtMs < 15e3))
    }));
    var Ve = Ne(846),
      Fe = Ne(6528),
      Se = Ne(2391);
    const Ze = Math.random() < .25,
      je = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      Ke = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      ze = new Set(le.e);
    class We {
      constructor(ee) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [Pe, Ne] of Object.entries(ee)) void 0 !== Ne && this.slotByPlacement.set(Ne, Pe)
      }
      requested(ee, Pe) {
        Pe ? this.Tx(ee, "load", "superseded", null) : this.lastEventAtMs.set(ee, performance.now())
      }
      closed(ee, Pe) {
        Pe && this.Tx(ee, "load", "closed", null)
      }
      answered(ee, Pe, Ne, Me) {
        let {
          answersLoad: qe,
          up: ye,
          Ax: Ye
        } = Pe;
        if (!ye && !qe) return;
        let te = "refresh";
        ye ? qe ? te = "load" : Ye && (te = "hidden") : te = "late";
        const le = function(ee, Pe) {
          var Ne, Me;
          if (ee) return "filled";
          if (null === Pe) return "other";
          if (je.has(Pe)) return "kept_dropped";
          const qe = null === (Ne = Ke.exec(Pe)) || void 0 === Ne || null === (Me = Ne[1]) || void 0 === Me ? void 0 : Me.replaceAll("-", "_");
          return void 0 !== qe && ze.has(qe) ? qe : "other"
        }(Ne, Me);
        this.Tx(ee, te, le, Me), this.lastEventAtMs.set(ee, performance.now())
      }
      Tx(ee, Pe, Me, qe) {
        const ye = this.slotByPlacement.get(ee);
        var Ye, te;
        if (Ze && void 0 !== ye) try {
          var se;
          const Le = performance.now();
          (0, xe.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, Re.b)(Le - (null !== (se = this.lastEventAtMs.get(ee)) && void 0 !== se ? se : Le), le.nb),
            elementValue: `${ye}:${Pe}:${Me}`,
            ...(0, Qe.e)()
          }), null !== qe && "kept_dropped" !== Me && (Ye = `${ye}_${Me}`, te = qe, Promise.resolve().then((() => Ne(2429))).then((ee => {
            let {
              reportClientError: Pe
            } = ee;
            Pe("app_banner", te, Ye, !1, 3)
          }), (ee => {
            console.warn("App banner answers: couldn't load the error reporter", ee)
          })))
        } catch (Le) {
          console.warn("App banner answers failed:", Le)
        }
      }
    }
    var ke = Ne(5735),
      De = Ne(459),
      Je = Ne(6119);

    function ve(ee, Pe, Ne, Me) {
      const qe = (ee + Pe - Ne) / 2,
        ye = Ne >= Me ? (Me - Ne) / 2 : De.c.clamp(qe, 0, Me - Ne);
      return De.c.clamp(ye, Math.min(ee, Pe - Ne), Math.max(ee, Pe - Ne))
    }
    const pe = {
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
    class Ae extends Me.e {
      constructor(ee) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = pe[ee], this.answers = new We(this.adUnitIds.banners), (0, Ye.observeAppRequestProgress)((ee => {
          const Pe = this.unsettledInterstitials[0];
          var Ne;
          "ads.showInterstitial" !== ee || void 0 === Pe || Pe.opened || (Pe.opened = !0, null === (Ne = Pe.onCovers) || void 0 === Ne || Ne.call(Pe))
        })), Ye.appBridge.on("ads.bannerStatus", (ee => {
          let {
            placementId: Pe,
            shown: Ne,
            error: Me
          } = ee;
          const qe = this.loadsAwaitingAnswer.delete(Pe),
            ye = this.isPlacementUp(Pe);
          if (this.answers.answered(Pe, {
              answersLoad: qe,
              up: ye,
              Ax: this.isPlacementKept(Pe)
            }, Ne, Me), !this.isPlacementUp(Pe)) return qe && (0, Se.j)(Ne), void console.debug(`AD ${Pe}: AdMob banner report for a banner no longer up, ignored: shown=${Ne} ${Me}`);
          const Ye = !this.bannerFirstResponseSeen.has(Pe);
          this.bannerFirstResponseSeen.add(Pe), Ne ? this.filledPlacements.add(Pe) : (this.filledPlacements.delete(Pe), this.dropKeptAdsOf(Pe, Me)), Ye ? ((0, Se.j)(Ne), Ne ? console.log(`AD ${Pe}: AdMob banner loaded`) : console.warn(`AD ${Pe}: AdMob banner failed to load: ${Me}`)) : Ne || console.warn(`AD ${Pe}: AdMob banner not shown after its first load: ${Me}`)
        }))
      }
      static async setup() {
        const ee = "mobileIos" === Ve.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ee}`), new Ae(ee)
      }
      muteGameDuring(ee) {
        return this.fullScreenAdsInFlight++, qe.d.set({
          soundOnFromAd: !1
        }), ee.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (qe.d.set({
            soundOnFromAd: !0
          }), ye.e.recoverAudio())
        }))
      }
      playRewarded(ee, Pe) {
        const Ne = this.adUnitIds.rewarded,
          Me = Ye.appBridge.request("ads.showRewarded", {
            placementId: Ne
          });
        Xe("rewarded", "ads.showRewarded", Me, this.muteGameDuring(Me).then((Ne => {
          let {
            rewarded: Me
          } = Ne;
          Me ? ee() : Pe()
        }), (ee => {
          console.warn(`AD ${Ne}: AdMob rewarded failed:`, ee), Pe()
        })), (ee => {
          let {
            rewarded: Pe
          } = ee;
          return Pe ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ee, Pe, Ne) {
        const Me = this.adUnitIds.interstitial,
          qe = {
            onCovers: Ne,
            opened: !1
          };
        this.unsettledInterstitials.push(qe);
        const ye = Ye.appBridge.request("ads.showInterstitial", {
            placementId: Me
          }),
          te = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(qe), 1)
          };
        ye.then(te, te);
        Xe(Pe, "ads.showInterstitial", ye, this.muteGameDuring(ye).then((() => {
          ee()
        }), (Pe => {
          console.warn(`AD ${Me}: AdMob interstitial failed:`, Pe), ee()
        })), (ee => {
          let {
            shown: Pe
          } = ee;
          return Pe ? "shown" : "not_shown"
        }))
      }
      renderBanner(ee) {
        var Pe;
        const Ne = (0, Fe.c)(ee),
          Me = this.adUnitIds.banners[Ne];
        if (void 0 === Me) return;
        const qe = document.getElementById(ee.divId);
        if (!qe) return console.warn(`AD ${Ne}: AdMob renderBanner called but div ${ee.divId} is not in DOM`), void this.clearKeptBanner(ee);
        const ye = qe.getBoundingClientRect(),
          te = window.innerWidth,
          le = window.innerHeight;
        if (0 === te || 0 === le) return console.warn(`AD ${Ne}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ee);
        const se = (0, ke.i)(ee.alias, ye.width, ye.height);
        if (0 === se.length) {
          console.log(`AD ${Ne}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${ye.width}x${ye.height} slot`);
          const ee = this.bannerPlacementByBloxdId.get(Ne);
          return void(void 0 !== ee && this.dropBanner(Ne, ee))
        }
        const Qe = this.bannerPlacementByBloxdId.get(Ne) === Me,
          xe = this.keptBloxdIds.has(Ne) && Qe,
          Re = xe ? this.loadedUnitByBloxdId.get(Ne) : void 0,
          Le = null !== (Pe = se.find((ee => ee.width === (null === Re || void 0 === Re ? void 0 : Re.width) && ee.height === Re.height))) && void 0 !== Pe ? Pe : se[0],
          me = function(ee, Pe, Ne) {
            let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const qe = ve(ee.left, ee.right, Pe.width, Ne.width),
              ye = ve(ee.top, ee.bottom, Pe.height, Ne.height),
              Ye = {
                left: qe,
                top: ye,
                right: qe + Pe.width,
                bottom: ye + Pe.height
              };
            return Ye.left >= -1 && Ye.top >= -1 && Ye.right <= Ne.width + 1 && Ye.bottom <= Ne.height + 1 ? (0, Je.k)(Ye, Pe.width * Me / 2, Pe.height * Me / 2) : {
              left: De.c.clamp(ee.left, 0, Ne.width),
              top: De.c.clamp(ee.top, 0, Ne.height),
              right: De.c.clamp(ee.right, 0, Ne.width),
              bottom: De.c.clamp(ee.bottom, 0, Ne.height)
            }
          }(ye, Le, {
            width: te,
            height: le
          }, ke.e),
          he = {
            x1: me.left / te * 100,
            y1: me.top / le * 100,
            x2: me.right / te * 100,
            y2: me.bottom / le * 100
          };
        this.keptBloxdIds.delete(Ne), this.bannerPlacementByBloxdId.set(Ne, Me), this.renderedDivByBloxdId.set(Ne, ee.divId), this.loadedUnitByBloxdId.set(Ne, Le), console.log(`AD ${Ne}: AdMob renderBanner placementId=${Me}${xe?" (kept ad)":""} unit=${Le.width}x${Le.height} box=`, he, "sizes=", se), xe || (this.filledPlacements.delete(Me), this.answers.requested(Me, Qe && this.loadsAwaitingAnswer.has(Me)), this.loadsAwaitingAnswer.add(Me), (0, Se.f)("site_sdk")), Ye.appBridge.emit("ads.showBanner", {
          placementId: Me,
          ...he,
          sizes: se
        })
      }
      clearBanner(ee) {
        const Pe = (0, Fe.c)(ee),
          Ne = this.bannerPlacementByBloxdId.get(Pe);
        if (void 0 === Ne) return;
        const Me = this.renderedDivByBloxdId.get(Pe);
        Me === ee.divId ? (console.log(`AD ${Pe}: AdMob clearBanner placementId=${Ne}`), this.dropBanner(Pe, Ne)) : console.log(`AD ${Pe}: AdMob clearBanner for ${ee.divId} ignored: the slot's banner is ${Me}'s`)
      }
      dropBanner(ee, Pe) {
        this.answers.closed(Pe, this.loadsAwaitingAnswer.has(Pe)), this.bannerPlacementByBloxdId.delete(ee), this.renderedDivByBloxdId.delete(ee), this.loadedUnitByBloxdId.delete(ee), this.keptBloxdIds.delete(ee), this.bannerFirstResponseSeen.delete(Pe), this.filledPlacements.delete(Pe), Ye.appBridge.emit("ads.hideBanner", {
          placementId: Pe
        })
      }
      isBannerKept(ee) {
        return this.keptBloxdIds.has((0, Fe.c)(ee))
      }
      hideKeepingBanner(ee) {
        const Pe = (0, Fe.c)(ee),
          Ne = this.bannerPlacementByBloxdId.get(Pe);
        return !(void 0 === Ne || !this.filledPlacements.has(Ne) || !Ye.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(Pe), console.log(`AD ${Pe}: AdMob hides its banner, keeping the ad, placementId=${Ne}`), Ye.appBridge.emit("ads.hideBanner", {
          placementId: Ne,
          keep: !0
        }), !0)
      }
      clearKeptBanner(ee) {
        const Pe = (0, Fe.c)(ee),
          Ne = this.bannerPlacementByBloxdId.get(Pe);
        this.keptBloxdIds.has(Pe) && void 0 !== Ne && (console.log(`AD ${Pe}: AdMob drops its kept ad, placementId=${Ne}`), this.dropBanner(Pe, Ne))
      }
      isPlacementKept(ee) {
        for (const Pe of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(Pe) === ee) return !0;
        return !1
      }
      isPlacementUp(ee) {
        for (const Pe of this.bannerPlacementByBloxdId.values())
          if (Pe === ee) return !0;
        return !1
      }
      dropKeptAdsOf(ee, Pe) {
        for (const Ne of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(Ne) === ee && (console.log(`AD ${Ne}: AdMob drops its kept ad (${Pe}), placementId=${ee}`), this.dropBanner(Ne, ee))
      }
      canShowBloxdAd(ee) {
        return !1
      }
    }
  },
  10403: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      f: () => qe
    });
    let Me = null;

    function qe(ee) {
      Me = ee
    }

    function ye(ee) {
      return null !== Me && Me(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);