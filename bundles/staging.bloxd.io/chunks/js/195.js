export const id = 195;
export const ids = [195];
export const modules = {
  9441: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      AdMobSdkAdaptor: () => kp
    });
    var Zp = gp(1808),
      Tp = gp(18),
      zp = gp(6863),
      Op = gp(2287),
      Dp = gp(2310),
      ap = gp(923),
      Bp = gp(9446),
      Ip = gp(1990),
      lp = gp(2007),
      bp = gp(1998);

    function jp(pp, op, gp) {
      try {
        (0, lp.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: pp,
          durationMs: (0, bp.e)(op, ap.kb),
          ...void 0 !== gp && {
            elementValue: gp
          },
          ...(0, Ip.e)()
        })
      } catch (Zp) {
        console.error("App ad milestones failed:", Zp)
      }
    }
    const qp = new Set(["busy", "unsupported", "notInApp"]);
    const Cp = [];
    let ip = !1;

    function Up(pp) {
      const op = Cp.find((op => op.requestName === pp));
      void 0 === op || op.opened || (op.opened = !0, jp("app_ad_opened", performance.now() - op.requestedAtMs))
    }

    function rp(pp, op, gp, Zp, Tp) {
      const zp = performance.now();
      queueMicrotask((() => {
        ! function(pp, op, gp, Zp, Tp, zp) {
          jp("app_ad_requested", gp, pp), ip || (ip = !0, (0, Op.observeAppRequestProgress)(Up));
          const ap = {
            requestName: op,
            requestedAtMs: gp,
            opened: !1
          };
          Cp.push(ap);
          let Bp = !1;
          const Ip = () => {
            !Bp && document.hidden && (Bp = !0, jp("app_ad_hidden_proxy", performance.now() - gp))
          };
          document.addEventListener("visibilitychange", Ip);
          let lp = "error";
          Zp.then((pp => {
            lp = zp(pp), dp(ap, Ip)
          }), (pp => {
            lp = function(pp) {
              return pp instanceof Dp.d ? "timeout" === pp.code ? "timeout" : qp.has(pp.code) ? "refused" : "error" : "error"
            }(pp), dp(ap, Ip)
          })), Tp.finally((() => {
            jp("app_ad_closed", performance.now() - gp, lp)
          }))
        }(pp, op, zp, gp, Zp, Tp)
      }))
    }

    function dp(pp, op) {
      document.removeEventListener("visibilitychange", op), Cp.splice(Cp.indexOf(pp), 1)
    }(0, Bp.g)((function(pp) {
      return Cp.some((op => op.opened || pp - op.requestedAtMs < 15e3))
    }));
    var Vp = gp(848),
      vp = gp(6254),
      Sp = gp(441),
      Rp = gp(2331);
    const Fp = Math.random() < .25,
      Ap = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      yp = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      sp = new Set(ap.c);
    class Jp {
      constructor(pp) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [op, gp] of Object.entries(pp)) void 0 !== gp && this.slotByPlacement.set(gp, op)
      }
      requested(pp, op) {
        op ? this.bl(pp, "load", "superseded", null) : this.lastEventAtMs.set(pp, performance.now())
      }
      closed(pp, op) {
        op && this.bl(pp, "load", "closed", null)
      }
      answered(pp, op, gp, Zp) {
        let {
          answersLoad: Tp,
          up: zp,
          Ol: Op
        } = op;
        if (!zp && !Tp) return;
        let Dp = "refresh";
        zp ? Tp ? Dp = "load" : Op && (Dp = "hidden") : Dp = "late";
        const ap = function(pp, op) {
          var gp, Zp;
          if (pp) return "filled";
          if (null === op) return "other";
          if (Ap.has(op)) return "kept_dropped";
          const Tp = null === (gp = yp.exec(op)) || void 0 === gp || null === (Zp = gp[1]) || void 0 === Zp ? void 0 : Zp.replaceAll("-", "_");
          return void 0 !== Tp && sp.has(Tp) ? Tp : "other"
        }(gp, Zp);
        this.bl(pp, Dp, ap, Zp), this.lastEventAtMs.set(pp, performance.now())
      }
      bl(pp, op, Zp, Tp) {
        const zp = this.slotByPlacement.get(pp);
        var Op, Dp;
        if (Fp && void 0 !== zp) try {
          var Bp;
          const jp = performance.now();
          (0, lp.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, bp.e)(jp - (null !== (Bp = this.lastEventAtMs.get(pp)) && void 0 !== Bp ? Bp : jp), ap.kb),
            elementValue: `${zp}:${op}:${Zp}`,
            ...(0, Ip.e)()
          }), null !== Tp && "kept_dropped" !== Zp && (Op = `${zp}_${Zp}`, Dp = Tp, Promise.resolve().then((() => gp(2397))).then((pp => {
            let {
              reportClientError: op
            } = pp;
            op("app_banner", Dp, Op, !1, 3)
          }), (pp => {
            console.warn("App banner answers: couldn't load the error reporter", pp)
          })))
        } catch (jp) {
          console.warn("App banner answers failed:", jp)
        }
      }
    }
    const Lp = {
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
    class kp extends Zp.e {
      constructor(pp) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.adUnitIds = Lp[pp], this.answers = new Jp(this.adUnitIds.banners), Op.appBridge.on("ads.bannerStatus", (pp => {
          let {
            placementId: op,
            shown: gp,
            error: Zp
          } = pp;
          const Tp = this.loadsAwaitingAnswer.delete(op),
            zp = this.isPlacementUp(op);
          if (this.answers.answered(op, {
              answersLoad: Tp,
              up: zp,
              Ol: this.isPlacementKept(op)
            }, gp, Zp), !this.isPlacementUp(op)) return Tp && (0, Rp.m)(gp), void console.debug(`AD ${op}: AdMob banner report for a banner no longer up, ignored: shown=${gp} ${Zp}`);
          const Op = !this.bannerFirstResponseSeen.has(op);
          this.bannerFirstResponseSeen.add(op), gp ? this.filledPlacements.add(op) : (this.filledPlacements.delete(op), this.dropKeptAdsOf(op, Zp)), Op ? ((0, Rp.m)(gp), gp ? console.log(`AD ${op}: AdMob banner loaded`) : console.warn(`AD ${op}: AdMob banner failed to load: ${Zp}`)) : gp || console.warn(`AD ${op}: AdMob banner not shown after its first load: ${Zp}`)
        }))
      }
      static async setup() {
        const pp = "mobileIos" === Vp.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${pp}`), new kp(pp)
      }
      muteGameDuring(pp) {
        return this.fullScreenAdsInFlight++, Tp.b.set({
          soundOnFromAd: !1
        }), pp.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Tp.b.set({
            soundOnFromAd: !0
          }), zp.c.recoverAudio())
        }))
      }
      playRewarded(pp, op) {
        const gp = this.adUnitIds.rewarded,
          Zp = Op.appBridge.request("ads.showRewarded", {
            placementId: gp
          });
        rp("rewarded", "ads.showRewarded", Zp, this.muteGameDuring(Zp).then((gp => {
          let {
            rewarded: Zp
          } = gp;
          Zp ? pp() : op()
        }), (pp => {
          console.warn(`AD ${gp}: AdMob rewarded failed:`, pp), op()
        })), (pp => {
          let {
            rewarded: op
          } = pp;
          return op ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(pp, op) {
        const gp = this.adUnitIds.interstitial,
          Zp = Op.appBridge.request("ads.showInterstitial", {
            placementId: gp
          });
        rp(op, "ads.showInterstitial", Zp, this.muteGameDuring(Zp).then((() => {
          pp()
        }), (op => {
          console.warn(`AD ${gp}: AdMob interstitial failed:`, op), pp()
        })), (pp => {
          let {
            shown: op
          } = pp;
          return op ? "shown" : "not_shown"
        }))
      }
      renderBanner(pp) {
        const op = (0, vp.d)(pp),
          gp = this.adUnitIds.banners[op];
        if (void 0 === gp) return;
        const Zp = document.getElementById(pp.divId);
        if (!Zp) return console.warn(`AD ${op}: AdMob renderBanner called but div ${pp.divId} is not in DOM`), void this.clearKeptBanner(pp);
        const Tp = Zp.getBoundingClientRect(),
          zp = window.innerWidth,
          Dp = window.innerHeight;
        if (0 === zp || 0 === Dp) return console.warn(`AD ${op}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(pp);
        const ap = {
            x1: Sp.d.clamp(Tp.left / zp * 100, 0, 100),
            y1: Sp.d.clamp(Tp.top / Dp * 100, 0, 100),
            x2: Sp.d.clamp(Tp.right / zp * 100, 0, 100),
            y2: Sp.d.clamp(Tp.bottom / Dp * 100, 0, 100)
          },
          Bp = this.bannerPlacementByBloxdId.get(op) === gp,
          Ip = this.keptBloxdIds.has(op) && Bp;
        this.keptBloxdIds.delete(op), this.bannerPlacementByBloxdId.set(op, gp), this.renderedDivByBloxdId.set(op, pp.divId), console.log(`AD ${op}: AdMob renderBanner placementId=${gp}${Ip?" (kept ad)":""} box=`, ap), Ip || (this.filledPlacements.delete(gp), this.answers.requested(gp, Bp && this.loadsAwaitingAnswer.has(gp)), this.loadsAwaitingAnswer.add(gp), (0, Rp.i)("site_sdk")), Op.appBridge.emit("ads.showBanner", {
          placementId: gp,
          ...ap
        })
      }
      clearBanner(pp) {
        const op = (0, vp.d)(pp),
          gp = this.bannerPlacementByBloxdId.get(op);
        if (void 0 === gp) return;
        const Zp = this.renderedDivByBloxdId.get(op);
        Zp === pp.divId ? (console.log(`AD ${op}: AdMob clearBanner placementId=${gp}`), this.dropBanner(op, gp)) : console.log(`AD ${op}: AdMob clearBanner for ${pp.divId} ignored: the slot's banner is ${Zp}'s`)
      }
      dropBanner(pp, op) {
        this.answers.closed(op, this.loadsAwaitingAnswer.has(op)), this.bannerPlacementByBloxdId.delete(pp), this.renderedDivByBloxdId.delete(pp), this.keptBloxdIds.delete(pp), this.bannerFirstResponseSeen.delete(op), this.filledPlacements.delete(op), Op.appBridge.emit("ads.hideBanner", {
          placementId: op
        })
      }
      isBannerKept(pp) {
        return this.keptBloxdIds.has((0, vp.d)(pp))
      }
      hideKeepingBanner(pp) {
        const op = (0, vp.d)(pp),
          gp = this.bannerPlacementByBloxdId.get(op);
        return !(void 0 === gp || !this.filledPlacements.has(gp) || !Op.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(op), console.log(`AD ${op}: AdMob hides its banner, keeping the ad, placementId=${gp}`), Op.appBridge.emit("ads.hideBanner", {
          placementId: gp,
          keep: !0
        }), !0)
      }
      clearKeptBanner(pp) {
        const op = (0, vp.d)(pp),
          gp = this.bannerPlacementByBloxdId.get(op);
        this.keptBloxdIds.has(op) && void 0 !== gp && (console.log(`AD ${op}: AdMob drops its kept ad, placementId=${gp}`), this.dropBanner(op, gp))
      }
      isPlacementKept(pp) {
        for (const op of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(op) === pp) return !0;
        return !1
      }
      isPlacementUp(pp) {
        for (const op of this.bannerPlacementByBloxdId.values())
          if (op === pp) return !0;
        return !1
      }
      dropKeptAdsOf(pp, op) {
        for (const gp of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(gp) === pp && (console.log(`AD ${gp}: AdMob drops its kept ad (${op}), placementId=${pp}`), this.dropBanner(gp, pp))
      }
      canShowBloxdAd(pp) {
        return !1
      }
    }
  },
  9446: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => Tp
    });
    let Zp = null;

    function Tp(pp) {
      Zp = pp
    }

    function zp(pp) {
      return null !== Zp && Zp(pp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);