export const id = 207;
export const ids = [207];
export const modules = {
  9795: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      AdMobSdkAdaptor: () => Bw
    });
    var Fw = Uw(1775),
      Dw = Uw(18),
      uw = Uw(7200),
      jw = Uw(2308),
      pw = Uw(2331),
      ow = Uw(943),
      Lw = Uw(9797),
      Kw = Uw(1980),
      tw = Uw(1993),
      ew = Uw(1987);

    function Qw(ww, Pw, Uw) {
      try {
        (0, tw.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ww,
          durationMs: (0, ew.e)(Pw, ow.db),
          ...void 0 !== Uw && {
            elementValue: Uw
          },
          ...(0, Kw.e)()
        })
      } catch (Fw) {
        console.error("App ad milestones failed:", Fw)
      }
    }
    const hw = new Set(["busy", "unsupported", "notInApp"]);
    const Ew = [];
    let Zw = !1;

    function gw(ww) {
      const Pw = Ew.find((Pw => Pw.requestName === ww));
      void 0 === Pw || Pw.opened || (Pw.opened = !0, Qw("app_ad_opened", performance.now() - Pw.requestedAtMs))
    }

    function Ww(ww, Pw, Uw, Fw, Dw) {
      const uw = performance.now();
      queueMicrotask((() => {
        ! function(ww, Pw, Uw, Fw, Dw, uw) {
          Qw("app_ad_requested", Uw, ww), Zw || (Zw = !0, (0, jw.observeAppRequestProgress)(gw));
          const ow = {
            requestName: Pw,
            requestedAtMs: Uw,
            opened: !1
          };
          Ew.push(ow);
          let Lw = !1;
          const Kw = () => {
            !Lw && document.hidden && (Lw = !0, Qw("app_ad_hidden_proxy", performance.now() - Uw))
          };
          document.addEventListener("visibilitychange", Kw);
          let tw = "error";
          Fw.then((ww => {
            tw = uw(ww), nw(ow, Kw)
          }), (ww => {
            tw = function(ww) {
              return ww instanceof pw.d ? "timeout" === ww.code ? "timeout" : hw.has(ww.code) ? "refused" : "error" : "error"
            }(ww), nw(ow, Kw)
          })), Dw.finally((() => {
            Qw("app_ad_closed", performance.now() - Uw, tw)
          }))
        }(ww, Pw, uw, Uw, Fw, Dw)
      }))
    }

    function nw(ww, Pw) {
      document.removeEventListener("visibilitychange", Pw), Ew.splice(Ew.indexOf(ww), 1)
    }(0, Lw.e)((function(ww) {
      return Ew.some((Pw => Pw.opened || ww - Pw.requestedAtMs < 15e3))
    }));
    var sw = Uw(868),
      aw = Uw(6424),
      Aw = Uw(472),
      lw = Uw(2350);
    const dw = Math.random() < .25,
      Hw = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      qw = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      Mw = new Set(ow.c);
    class mw {
      constructor(ww) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [Pw, Uw] of Object.entries(ww)) void 0 !== Uw && this.slotByPlacement.set(Uw, Pw)
      }
      requested(ww, Pw) {
        Pw ? this.Wt(ww, "load", "superseded", null) : this.lastEventAtMs.set(ww, performance.now())
      }
      closed(ww, Pw) {
        Pw && this.Wt(ww, "load", "closed", null)
      }
      answered(ww, Pw, Uw, Fw) {
        let {
          answersLoad: Dw,
          up: uw,
          Qt: jw
        } = Pw;
        if (!uw && !Dw) return;
        let pw = "refresh";
        uw ? Dw ? pw = "load" : jw && (pw = "hidden") : pw = "late";
        const ow = function(ww, Pw) {
          var Uw, Fw;
          if (ww) return "filled";
          if (null === Pw) return "other";
          if (Hw.has(Pw)) return "kept_dropped";
          const Dw = null === (Uw = qw.exec(Pw)) || void 0 === Uw || null === (Fw = Uw[1]) || void 0 === Fw ? void 0 : Fw.replaceAll("-", "_");
          return void 0 !== Dw && Mw.has(Dw) ? Dw : "other"
        }(Uw, Fw);
        this.Wt(ww, pw, ow, Fw), this.lastEventAtMs.set(ww, performance.now())
      }
      Wt(ww, Pw, Fw, Dw) {
        const uw = this.slotByPlacement.get(ww);
        var jw, pw;
        if (dw && void 0 !== uw) try {
          var Lw;
          const Qw = performance.now();
          (0, tw.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, ew.e)(Qw - (null !== (Lw = this.lastEventAtMs.get(ww)) && void 0 !== Lw ? Lw : Qw), ow.db),
            elementValue: `${uw}:${Pw}:${Fw}`,
            ...(0, Kw.e)()
          }), null !== Dw && "kept_dropped" !== Fw && (jw = `${uw}_${Fw}`, pw = Dw, Promise.resolve().then((() => Uw(2414))).then((ww => {
            let {
              reportClientError: Pw
            } = ww;
            Pw("app_banner", pw, jw, !1, 3)
          }), (ww => {
            console.warn("App banner answers: couldn't load the error reporter", ww)
          })))
        } catch (Qw) {
          console.warn("App banner answers failed:", Qw)
        }
      }
    }
    const fw = {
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
    class Bw extends Fw.d {
      constructor(ww) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = fw[ww], this.answers = new mw(this.adUnitIds.banners), (0, jw.observeAppRequestProgress)((ww => {
          const Pw = this.unsettledInterstitials[0];
          var Uw;
          "ads.showInterstitial" !== ww || void 0 === Pw || Pw.opened || (Pw.opened = !0, null === (Uw = Pw.onCovers) || void 0 === Uw || Uw.call(Pw))
        })), jw.appBridge.on("ads.bannerStatus", (ww => {
          let {
            placementId: Pw,
            shown: Uw,
            error: Fw
          } = ww;
          const Dw = this.loadsAwaitingAnswer.delete(Pw),
            uw = this.isPlacementUp(Pw);
          if (this.answers.answered(Pw, {
              answersLoad: Dw,
              up: uw,
              Qt: this.isPlacementKept(Pw)
            }, Uw, Fw), !this.isPlacementUp(Pw)) return Dw && (0, lw.j)(Uw), void console.debug(`AD ${Pw}: AdMob banner report for a banner no longer up, ignored: shown=${Uw} ${Fw}`);
          const jw = !this.bannerFirstResponseSeen.has(Pw);
          this.bannerFirstResponseSeen.add(Pw), Uw ? this.filledPlacements.add(Pw) : (this.filledPlacements.delete(Pw), this.dropKeptAdsOf(Pw, Fw)), jw ? ((0, lw.j)(Uw), Uw ? console.log(`AD ${Pw}: AdMob banner loaded`) : console.warn(`AD ${Pw}: AdMob banner failed to load: ${Fw}`)) : Uw || console.warn(`AD ${Pw}: AdMob banner not shown after its first load: ${Fw}`)
        }))
      }
      static async setup() {
        const ww = "mobileIos" === sw.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ww}`), new Bw(ww)
      }
      muteGameDuring(ww) {
        return this.fullScreenAdsInFlight++, Dw.d.set({
          soundOnFromAd: !1
        }), ww.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Dw.d.set({
            soundOnFromAd: !0
          }), uw.c.recoverAudio())
        }))
      }
      playRewarded(ww, Pw) {
        const Uw = this.adUnitIds.rewarded,
          Fw = jw.appBridge.request("ads.showRewarded", {
            placementId: Uw
          });
        Ww("rewarded", "ads.showRewarded", Fw, this.muteGameDuring(Fw).then((Uw => {
          let {
            rewarded: Fw
          } = Uw;
          Fw ? ww() : Pw()
        }), (ww => {
          console.warn(`AD ${Uw}: AdMob rewarded failed:`, ww), Pw()
        })), (ww => {
          let {
            rewarded: Pw
          } = ww;
          return Pw ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ww, Pw, Uw) {
        const Fw = this.adUnitIds.interstitial,
          Dw = {
            onCovers: Uw,
            opened: !1
          };
        this.unsettledInterstitials.push(Dw);
        const uw = jw.appBridge.request("ads.showInterstitial", {
            placementId: Fw
          }),
          pw = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(Dw), 1)
          };
        uw.then(pw, pw);
        Ww(Pw, "ads.showInterstitial", uw, this.muteGameDuring(uw).then((() => {
          ww()
        }), (Pw => {
          console.warn(`AD ${Fw}: AdMob interstitial failed:`, Pw), ww()
        })), (ww => {
          let {
            shown: Pw
          } = ww;
          return Pw ? "shown" : "not_shown"
        }))
      }
      renderBanner(ww) {
        const Pw = (0, aw.e)(ww),
          Uw = this.adUnitIds.banners[Pw];
        if (void 0 === Uw) return;
        const Fw = document.getElementById(ww.divId);
        if (!Fw) return console.warn(`AD ${Pw}: AdMob renderBanner called but div ${ww.divId} is not in DOM`), void this.clearKeptBanner(ww);
        const Dw = Fw.getBoundingClientRect(),
          uw = window.innerWidth,
          pw = window.innerHeight;
        if (0 === uw || 0 === pw) return console.warn(`AD ${Pw}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ww);
        const ow = {
            x1: Aw.c.clamp(Dw.left / uw * 100, 0, 100),
            y1: Aw.c.clamp(Dw.top / pw * 100, 0, 100),
            x2: Aw.c.clamp(Dw.right / uw * 100, 0, 100),
            y2: Aw.c.clamp(Dw.bottom / pw * 100, 0, 100)
          },
          Lw = this.bannerPlacementByBloxdId.get(Pw) === Uw,
          Kw = this.keptBloxdIds.has(Pw) && Lw;
        this.keptBloxdIds.delete(Pw), this.bannerPlacementByBloxdId.set(Pw, Uw), this.renderedDivByBloxdId.set(Pw, ww.divId), console.log(`AD ${Pw}: AdMob renderBanner placementId=${Uw}${Kw?" (kept ad)":""} box=`, ow), Kw || (this.filledPlacements.delete(Uw), this.answers.requested(Uw, Lw && this.loadsAwaitingAnswer.has(Uw)), this.loadsAwaitingAnswer.add(Uw), (0, lw.h)("site_sdk")), jw.appBridge.emit("ads.showBanner", {
          placementId: Uw,
          ...ow
        })
      }
      clearBanner(ww) {
        const Pw = (0, aw.e)(ww),
          Uw = this.bannerPlacementByBloxdId.get(Pw);
        if (void 0 === Uw) return;
        const Fw = this.renderedDivByBloxdId.get(Pw);
        Fw === ww.divId ? (console.log(`AD ${Pw}: AdMob clearBanner placementId=${Uw}`), this.dropBanner(Pw, Uw)) : console.log(`AD ${Pw}: AdMob clearBanner for ${ww.divId} ignored: the slot's banner is ${Fw}'s`)
      }
      dropBanner(ww, Pw) {
        this.answers.closed(Pw, this.loadsAwaitingAnswer.has(Pw)), this.bannerPlacementByBloxdId.delete(ww), this.renderedDivByBloxdId.delete(ww), this.keptBloxdIds.delete(ww), this.bannerFirstResponseSeen.delete(Pw), this.filledPlacements.delete(Pw), jw.appBridge.emit("ads.hideBanner", {
          placementId: Pw
        })
      }
      isBannerKept(ww) {
        return this.keptBloxdIds.has((0, aw.e)(ww))
      }
      hideKeepingBanner(ww) {
        const Pw = (0, aw.e)(ww),
          Uw = this.bannerPlacementByBloxdId.get(Pw);
        return !(void 0 === Uw || !this.filledPlacements.has(Uw) || !jw.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(Pw), console.log(`AD ${Pw}: AdMob hides its banner, keeping the ad, placementId=${Uw}`), jw.appBridge.emit("ads.hideBanner", {
          placementId: Uw,
          keep: !0
        }), !0)
      }
      clearKeptBanner(ww) {
        const Pw = (0, aw.e)(ww),
          Uw = this.bannerPlacementByBloxdId.get(Pw);
        this.keptBloxdIds.has(Pw) && void 0 !== Uw && (console.log(`AD ${Pw}: AdMob drops its kept ad, placementId=${Uw}`), this.dropBanner(Pw, Uw))
      }
      isPlacementKept(ww) {
        for (const Pw of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(Pw) === ww) return !0;
        return !1
      }
      isPlacementUp(ww) {
        for (const Pw of this.bannerPlacementByBloxdId.values())
          if (Pw === ww) return !0;
        return !1
      }
      dropKeptAdsOf(ww, Pw) {
        for (const Uw of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(Uw) === ww && (console.log(`AD ${Uw}: AdMob drops its kept ad (${Pw}), placementId=${ww}`), this.dropBanner(Uw, ww))
      }
      canShowBloxdAd(ww) {
        return !1
      }
    }
  },
  9797: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      e: () => Dw
    });
    let Fw = null;

    function Dw(ww) {
      Fw = ww
    }

    function uw(ww) {
      return null !== Fw && Fw(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);