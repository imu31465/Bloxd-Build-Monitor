export const id = 215;
export const ids = [215];
export const modules = {
  10283: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      AdMobSdkAdaptor: () => Xk
    });
    var rk = jk(1796),
      Yk = jk(21),
      Qk = jk(7244),
      wk = jk(2324),
      Tk = jk(2352),
      ck = jk(920),
      yk = jk(10286),
      Uk = jk(1998),
      Ak = jk(2009),
      Ck = jk(2005);

    function Ek(kk, Rk, jk) {
      try {
        (0, Ak.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: kk,
          durationMs: (0, Ck.d)(Rk, ck.hb),
          ...void 0 !== jk && {
            elementValue: jk
          },
          ...(0, Uk.b)()
        })
      } catch (rk) {
        console.error("App ad milestones failed:", rk)
      }
    }
    const Gk = new Set(["busy", "unsupported", "notInApp"]);
    const Lk = [];
    let Dk = !1;

    function bk(kk) {
      const Rk = Lk.find((Rk => Rk.requestName === kk));
      void 0 === Rk || Rk.opened || (Rk.opened = !0, Ek("app_ad_opened", performance.now() - Rk.requestedAtMs))
    }

    function Bk(kk, Rk, jk, rk, Yk) {
      const Qk = performance.now();
      queueMicrotask((() => {
        ! function(kk, Rk, jk, rk, Yk, Qk) {
          Ek("app_ad_requested", jk, kk), Dk || (Dk = !0, (0, wk.observeAppRequestProgress)(bk));
          const ck = {
            requestName: Rk,
            requestedAtMs: jk,
            opened: !1
          };
          Lk.push(ck);
          let yk = !1;
          const Uk = () => {
            !yk && document.hidden && (yk = !0, Ek("app_ad_hidden_proxy", performance.now() - jk))
          };
          document.addEventListener("visibilitychange", Uk);
          let Ak = "error";
          rk.then((kk => {
            Ak = Qk(kk), Ik(ck, Uk)
          }), (kk => {
            Ak = function(kk) {
              return kk instanceof Tk.e ? "timeout" === kk.code ? "timeout" : Gk.has(kk.code) ? "refused" : "error" : "error"
            }(kk), Ik(ck, Uk)
          })), Yk.finally((() => {
            Ek("app_ad_closed", performance.now() - jk, Ak)
          }))
        }(kk, Rk, Qk, jk, rk, Yk)
      }))
    }

    function Ik(kk, Rk) {
      document.removeEventListener("visibilitychange", Rk), Lk.splice(Lk.indexOf(kk), 1)
    }(0, yk.d)((function(kk) {
      return Lk.some((Rk => Rk.opened || kk - Rk.requestedAtMs < 15e3))
    }));
    var dk = jk(835),
      lk = jk(6523),
      Sk = jk(2364);
    const qk = Math.random() < .25,
      nk = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      Kk = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      ak = new Set(ck.d);
    class pk {
      constructor(kk) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [Rk, jk] of Object.entries(kk)) void 0 !== jk && this.slotByPlacement.set(jk, Rk)
      }
      requested(kk, Rk) {
        Rk ? this.lA(kk, "load", "superseded", null) : this.lastEventAtMs.set(kk, performance.now())
      }
      closed(kk, Rk) {
        Rk && this.lA(kk, "load", "closed", null)
      }
      answered(kk, Rk, jk, rk) {
        let {
          answersLoad: Yk,
          up: Qk,
          DA: wk
        } = Rk;
        if (!Qk && !Yk) return;
        let Tk = "refresh";
        Qk ? Yk ? Tk = "load" : wk && (Tk = "hidden") : Tk = "late";
        const ck = function(kk, Rk) {
          var jk, rk;
          if (kk) return "filled";
          if (null === Rk) return "other";
          if (nk.has(Rk)) return "kept_dropped";
          const Yk = null === (jk = Kk.exec(Rk)) || void 0 === jk || null === (rk = jk[1]) || void 0 === rk ? void 0 : rk.replaceAll("-", "_");
          return void 0 !== Yk && ak.has(Yk) ? Yk : "other"
        }(jk, rk);
        this.lA(kk, Tk, ck, rk), this.lastEventAtMs.set(kk, performance.now())
      }
      lA(kk, Rk, rk, Yk) {
        const Qk = this.slotByPlacement.get(kk);
        var wk, Tk;
        if (qk && void 0 !== Qk) try {
          var yk;
          const Ek = performance.now();
          (0, Ak.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, Ck.d)(Ek - (null !== (yk = this.lastEventAtMs.get(kk)) && void 0 !== yk ? yk : Ek), ck.hb),
            elementValue: `${Qk}:${Rk}:${rk}`,
            ...(0, Uk.b)()
          }), null !== Yk && "kept_dropped" !== rk && (wk = `${Qk}_${rk}`, Tk = Yk, Promise.resolve().then((() => jk(2421))).then((kk => {
            let {
              reportClientError: Rk
            } = kk;
            Rk("app_banner", Tk, wk, !1, 3)
          }), (kk => {
            console.warn("App banner answers: couldn't load the error reporter", kk)
          })))
        } catch (Ek) {
          console.warn("App banner answers failed:", Ek)
        }
      }
    }
    var zk = jk(5691),
      Fk = jk(472),
      Hk = jk(6095);

    function Zk(kk, Rk, jk, rk) {
      const Yk = (kk + Rk - jk) / 2,
        Qk = jk >= rk ? (rk - jk) / 2 : Fk.e.clamp(Yk, 0, rk - jk);
      return Fk.e.clamp(Qk, Math.min(kk, Rk - jk), Math.max(kk, Rk - jk))
    }
    const tk = {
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
    class Xk extends rk.c {
      constructor(kk) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 1e4, this.unsettledInterstitials = [], this.adUnitIds = tk[kk], this.answers = new pk(this.adUnitIds.banners), (0, wk.observeAppRequestProgress)((kk => {
          const Rk = this.unsettledInterstitials[0];
          var jk;
          "ads.showInterstitial" !== kk || void 0 === Rk || Rk.opened || (Rk.opened = !0, null === (jk = Rk.onCovers) || void 0 === jk || jk.call(Rk))
        })), wk.appBridge.on("ads.bannerStatus", (kk => {
          let {
            placementId: Rk,
            shown: jk,
            error: rk
          } = kk;
          const Yk = this.loadsAwaitingAnswer.delete(Rk),
            Qk = this.isPlacementUp(Rk);
          if (this.answers.answered(Rk, {
              answersLoad: Yk,
              up: Qk,
              DA: this.isPlacementKept(Rk)
            }, jk, rk), !this.isPlacementUp(Rk)) return Yk && (0, Sk.m)(jk), void console.debug(`AD ${Rk}: AdMob banner report for a banner no longer up, ignored: shown=${jk} ${rk}`);
          const wk = !this.bannerFirstResponseSeen.has(Rk);
          this.bannerFirstResponseSeen.add(Rk), jk ? this.filledPlacements.add(Rk) : (this.filledPlacements.delete(Rk), this.dropKeptAdsOf(Rk, rk)), wk ? ((0, Sk.m)(jk), jk ? console.log(`AD ${Rk}: AdMob banner loaded`) : console.warn(`AD ${Rk}: AdMob banner failed to load: ${rk}`)) : jk || console.warn(`AD ${Rk}: AdMob banner not shown after its first load: ${rk}`)
        }))
      }
      static async setup() {
        const kk = "mobileIos" === dk.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${kk}`), new Xk(kk)
      }
      muteGameDuring(kk) {
        return this.fullScreenAdsInFlight++, Yk.c.set({
          soundOnFromAd: !1
        }), kk.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Yk.c.set({
            soundOnFromAd: !0
          }), Qk.b.recoverAudio())
        }))
      }
      playRewarded(kk, Rk) {
        const jk = this.adUnitIds.rewarded,
          rk = wk.appBridge.request("ads.showRewarded", {
            placementId: jk
          });
        Bk("rewarded", "ads.showRewarded", rk, this.muteGameDuring(rk).then((jk => {
          let {
            rewarded: rk
          } = jk;
          rk ? kk() : Rk()
        }), (kk => {
          console.warn(`AD ${jk}: AdMob rewarded failed:`, kk), Rk()
        })), (kk => {
          let {
            rewarded: Rk
          } = kk;
          return Rk ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(kk, Rk, jk) {
        const rk = this.adUnitIds.interstitial,
          Yk = {
            onCovers: jk,
            opened: !1
          };
        this.unsettledInterstitials.push(Yk);
        const Qk = wk.appBridge.request("ads.showInterstitial", {
            placementId: rk
          }),
          Tk = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(Yk), 1)
          };
        Qk.then(Tk, Tk);
        Bk(Rk, "ads.showInterstitial", Qk, this.muteGameDuring(Qk).then((() => {
          kk()
        }), (Rk => {
          console.warn(`AD ${rk}: AdMob interstitial failed:`, Rk), kk()
        })), (kk => {
          let {
            shown: Rk
          } = kk;
          return Rk ? "shown" : "not_shown"
        }))
      }
      renderBanner(kk) {
        var Rk;
        const jk = (0, lk.b)(kk),
          rk = this.adUnitIds.banners[jk];
        if (void 0 === rk) return;
        const Yk = document.getElementById(kk.divId);
        if (!Yk) return console.warn(`AD ${jk}: AdMob renderBanner called but div ${kk.divId} is not in DOM`), void this.clearKeptBanner(kk);
        const Qk = Yk.getBoundingClientRect(),
          Tk = window.innerWidth,
          ck = window.innerHeight;
        if (0 === Tk || 0 === ck) return console.warn(`AD ${jk}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(kk);
        const yk = (0, zk.i)(kk.alias, Qk.width, Qk.height);
        if (0 === yk.length) {
          console.log(`AD ${jk}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${Qk.width}x${Qk.height} slot`);
          const kk = this.bannerPlacementByBloxdId.get(jk);
          return void(void 0 !== kk && this.dropBanner(jk, kk))
        }
        const Uk = this.bannerPlacementByBloxdId.get(jk) === rk,
          Ak = this.keptBloxdIds.has(jk) && Uk,
          Ck = Ak ? this.loadedUnitByBloxdId.get(jk) : void 0,
          Ek = null !== (Rk = yk.find((kk => kk.width === (null === Ck || void 0 === Ck ? void 0 : Ck.width) && kk.height === Ck.height))) && void 0 !== Rk ? Rk : yk[0],
          Gk = function(kk, Rk, jk) {
            let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const Yk = Zk(kk.left, kk.right, Rk.width, jk.width),
              Qk = Zk(kk.top, kk.bottom, Rk.height, jk.height),
              wk = {
                left: Yk,
                top: Qk,
                right: Yk + Rk.width,
                bottom: Qk + Rk.height
              };
            return wk.left >= -1 && wk.top >= -1 && wk.right <= jk.width + 1 && wk.bottom <= jk.height + 1 ? (0, Hk.i)(wk, Rk.width * rk / 2, Rk.height * rk / 2) : {
              left: Fk.e.clamp(kk.left, 0, jk.width),
              top: Fk.e.clamp(kk.top, 0, jk.height),
              right: Fk.e.clamp(kk.right, 0, jk.width),
              bottom: Fk.e.clamp(kk.bottom, 0, jk.height)
            }
          }(Qk, Ek, {
            width: Tk,
            height: ck
          }, zk.e),
          Lk = {
            x1: Gk.left / Tk * 100,
            y1: Gk.top / ck * 100,
            x2: Gk.right / Tk * 100,
            y2: Gk.bottom / ck * 100
          };
        this.keptBloxdIds.delete(jk), this.bannerPlacementByBloxdId.set(jk, rk), this.renderedDivByBloxdId.set(jk, kk.divId), this.loadedUnitByBloxdId.set(jk, Ek), console.log(`AD ${jk}: AdMob renderBanner placementId=${rk}${Ak?" (kept ad)":""} unit=${Ek.width}x${Ek.height} box=`, Lk, "sizes=", yk), Ak || (this.filledPlacements.delete(rk), this.answers.requested(rk, Uk && this.loadsAwaitingAnswer.has(rk)), this.loadsAwaitingAnswer.add(rk), (0, Sk.i)("site_sdk")), wk.appBridge.emit("ads.showBanner", {
          placementId: rk,
          ...Lk,
          sizes: yk
        })
      }
      clearBanner(kk) {
        const Rk = (0, lk.b)(kk),
          jk = this.bannerPlacementByBloxdId.get(Rk);
        if (void 0 === jk) return;
        const rk = this.renderedDivByBloxdId.get(Rk);
        rk === kk.divId ? (console.log(`AD ${Rk}: AdMob clearBanner placementId=${jk}`), this.dropBanner(Rk, jk)) : console.log(`AD ${Rk}: AdMob clearBanner for ${kk.divId} ignored: the slot's banner is ${rk}'s`)
      }
      dropBanner(kk, Rk) {
        this.answers.closed(Rk, this.loadsAwaitingAnswer.has(Rk)), this.bannerPlacementByBloxdId.delete(kk), this.renderedDivByBloxdId.delete(kk), this.loadedUnitByBloxdId.delete(kk), this.keptBloxdIds.delete(kk), this.bannerFirstResponseSeen.delete(Rk), this.filledPlacements.delete(Rk), wk.appBridge.emit("ads.hideBanner", {
          placementId: Rk
        })
      }
      isBannerKept(kk) {
        return this.keptBloxdIds.has((0, lk.b)(kk))
      }
      hideKeepingBanner(kk) {
        const Rk = (0, lk.b)(kk),
          jk = this.bannerPlacementByBloxdId.get(Rk);
        return !(void 0 === jk || !this.filledPlacements.has(jk) || !wk.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(Rk), console.log(`AD ${Rk}: AdMob hides its banner, keeping the ad, placementId=${jk}`), wk.appBridge.emit("ads.hideBanner", {
          placementId: jk,
          keep: !0
        }), !0)
      }
      clearKeptBanner(kk) {
        const Rk = (0, lk.b)(kk),
          jk = this.bannerPlacementByBloxdId.get(Rk);
        this.keptBloxdIds.has(Rk) && void 0 !== jk && (console.log(`AD ${Rk}: AdMob drops its kept ad, placementId=${jk}`), this.dropBanner(Rk, jk))
      }
      isPlacementKept(kk) {
        for (const Rk of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(Rk) === kk) return !0;
        return !1
      }
      isPlacementUp(kk) {
        for (const Rk of this.bannerPlacementByBloxdId.values())
          if (Rk === kk) return !0;
        return !1
      }
      dropKeptAdsOf(kk, Rk) {
        for (const jk of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(jk) === kk && (console.log(`AD ${jk}: AdMob drops its kept ad (${Rk}), placementId=${kk}`), this.dropBanner(jk, kk))
      }
      canShowBloxdAd(kk) {
        return !1
      }
    }
  },
  10286: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      d: () => Yk
    });
    let rk = null;

    function Yk(kk) {
      rk = kk
    }

    function Qk(kk) {
      return null !== rk && rk(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);