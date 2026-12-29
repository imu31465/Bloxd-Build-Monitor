export const id = 223;
export const ids = [223];
export const modules = {
  11341: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      AdMobSdkAdaptor: () => jk
    });
    var Xk = Ck(1801),
      Sk = Ck(21),
      Tk = Ck(7903),
      wk = Ck(2421),
      ik = Ck(2445),
      Gk = Ck(891),
      Vk = Ck(11347),
      Yk = Ck(2050),
      dk = Ck(2056),
      uk = Ck(2053);

    function Kk(kk, ek, Ck) {
      try {
        (0, dk.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: kk,
          durationMs: (0, uk.d)(ek, Gk.xb),
          ...void 0 !== Ck && {
            elementValue: Ck
          },
          ...(0, Yk.b)()
        })
      } catch (Xk) {
        console.error("App ad milestones failed:", Xk)
      }
    }
    const Qk = new Set(["busy", "unsupported", "notInApp"]);
    const Jk = [];
    let Pk = !1;

    function xk(kk) {
      const ek = Jk.find((ek => ek.requestName === kk));
      void 0 === ek || ek.opened || (ek.opened = !0, Kk("app_ad_opened", performance.now() - ek.requestedAtMs))
    }

    function ck(kk, ek, Ck, Xk, Sk) {
      const Tk = performance.now();
      queueMicrotask((() => {
        ! function(kk, ek, Ck, Xk, Sk, Tk) {
          Kk("app_ad_requested", Ck, kk), Pk || (Pk = !0, (0, wk.observeAppRequestProgress)(xk));
          const Gk = {
            requestName: ek,
            requestedAtMs: Ck,
            opened: !1
          };
          Jk.push(Gk);
          let Vk = !1;
          const Yk = () => {
            !Vk && document.hidden && (Vk = !0, Kk("app_ad_hidden_proxy", performance.now() - Ck))
          };
          document.addEventListener("visibilitychange", Yk);
          let dk = "error";
          Xk.then((kk => {
            dk = Tk(kk), Ak(Gk, Yk)
          }), (kk => {
            dk = function(kk) {
              return kk instanceof ik.e ? "timeout" === kk.code ? "timeout" : Qk.has(kk.code) ? "refused" : "error" : "error"
            }(kk), Ak(Gk, Yk)
          })), Sk.finally((() => {
            Kk("app_ad_closed", performance.now() - Ck, dk)
          }))
        }(kk, ek, Tk, Ck, Xk, Sk)
      }))
    }

    function Ak(kk, ek) {
      document.removeEventListener("visibilitychange", ek), Jk.splice(Jk.indexOf(kk), 1)
    }(0, Vk.f)((function(kk) {
      return Jk.some((ek => ek.opened || kk - ek.requestedAtMs < 15e3))
    }));
    var yk = Ck(814),
      Uk = Ck(7135),
      Rk = Ck(2488);
    const lk = Math.random() < .25,
      pk = new Set(["banner not loaded when kept", "kept banner expired", "kept banner reloaded"]),
      nk = /^\[googleMobileAds\/(?:error-code-)?([a-z-]+)\]/,
      fk = new Set(Gk.b);
    class Zk {
      constructor(kk) {
        this.slotByPlacement = new Map, this.lastEventAtMs = new Map;
        for (const [ek, Ck] of Object.entries(kk)) void 0 !== Ck && this.slotByPlacement.set(Ck, ek)
      }
      requested(kk, ek) {
        ek ? this.report(kk, "load", "superseded", null) : this.lastEventAtMs.set(kk, performance.now())
      }
      closed(kk, ek) {
        ek && this.report(kk, "load", "closed", null)
      }
      answered(kk, ek, Ck, Xk) {
        let {
          answersLoad: Sk,
          up: Tk,
          od: wk
        } = ek;
        if (!Tk && !Sk) return;
        let ik = "refresh";
        Tk ? Sk ? ik = "load" : wk && (ik = "hidden") : ik = "late";
        const Gk = function(kk, ek) {
          var Ck, Xk;
          if (kk) return "filled";
          if (null === ek) return "other";
          if (pk.has(ek)) return "kept_dropped";
          const Sk = null === (Ck = nk.exec(ek)) || void 0 === Ck || null === (Xk = Ck[1]) || void 0 === Xk ? void 0 : Xk.replaceAll("-", "_");
          return void 0 !== Sk && fk.has(Sk) ? Sk : "other"
        }(Ck, Xk);
        this.report(kk, ik, Gk, Xk), this.lastEventAtMs.set(kk, performance.now())
      }
      report(kk, ek, Xk, Sk) {
        const Tk = this.slotByPlacement.get(kk);
        var wk, ik;
        if (lk && void 0 !== Tk) try {
          var Vk;
          const Kk = performance.now();
          (0, dk.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: "app_banner_answer",
            durationMs: (0, uk.d)(Kk - (null !== (Vk = this.lastEventAtMs.get(kk)) && void 0 !== Vk ? Vk : Kk), Gk.xb),
            elementValue: `${Tk}:${ek}:${Xk}`,
            ...(0, Yk.b)()
          }), null !== Sk && "kept_dropped" !== Xk && (wk = `${Tk}_${Xk}`, ik = Sk, Promise.resolve().then((() => Ck(2534))).then((kk => {
            let {
              reportClientError: ek
            } = kk;
            ek("app_banner", ik, wk, !1, 3)
          }), (kk => {
            console.warn("App banner answers: couldn't load the error reporter", kk)
          })))
        } catch (Kk) {
          console.warn("App banner answers failed:", Kk)
        }
      }
    }
    var ak = Ck(6379),
      qk = Ck(156),
      bk = Ck(6687);

    function rk(kk, ek, Ck, Xk) {
      const Sk = (kk + ek - Ck) / 2,
        Tk = Ck >= Xk ? (Xk - Ck) / 2 : qk.e.clamp(Sk, 0, Xk - Ck);
      return qk.e.clamp(Tk, Math.min(kk, ek - Ck), Math.max(kk, ek - Ck))
    }
    const Mk = {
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
    class jk extends Xk.b {
      constructor(kk) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this.bannerFirstResponseSeen = new Set, this.loadsAwaitingAnswer = new Set, this.answers = void 0, this.fullScreenAdsInFlight = 0, this.skipAdPopupDelayMs = 15e3, this.unsettledInterstitials = [], this.adUnitIds = Mk[kk], this.answers = new Zk(this.adUnitIds.banners), (0, wk.observeAppRequestProgress)((kk => {
          const ek = this.unsettledInterstitials[0];
          var Ck;
          "ads.showInterstitial" !== kk || void 0 === ek || ek.opened || (ek.opened = !0, null === (Ck = ek.onCovers) || void 0 === Ck || Ck.call(ek))
        })), wk.appBridge.on("ads.bannerStatus", (kk => {
          let {
            placementId: ek,
            shown: Ck,
            error: Xk
          } = kk;
          const Sk = this.loadsAwaitingAnswer.delete(ek),
            Tk = this.isPlacementUp(ek);
          if (this.answers.answered(ek, {
              answersLoad: Sk,
              up: Tk,
              od: this.isPlacementKept(ek)
            }, Ck, Xk), !this.isPlacementUp(ek)) return Sk && (0, Rk.h)(Ck), void console.debug(`AD ${ek}: AdMob banner report for a banner no longer up, ignored: shown=${Ck} ${Xk}`);
          const wk = !this.bannerFirstResponseSeen.has(ek);
          this.bannerFirstResponseSeen.add(ek), Ck ? this.filledPlacements.add(ek) : (this.filledPlacements.delete(ek), this.dropKeptAdsOf(ek, Xk)), wk ? ((0, Rk.h)(Ck), Ck ? console.log(`AD ${ek}: AdMob banner loaded`) : console.warn(`AD ${ek}: AdMob banner failed to load: ${Xk}`)) : Ck || console.warn(`AD ${ek}: AdMob banner not shown after its first load: ${Xk}`)
        }))
      }
      static async setup() {
        const kk = "mobileIos" === yk.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${kk}`), new jk(kk)
      }
      muteGameDuring(kk) {
        return this.fullScreenAdsInFlight++, Sk.b.set({
          soundOnFromAd: !1
        }), kk.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Sk.b.set({
            soundOnFromAd: !0
          }), Tk.b.recoverAudio())
        }))
      }
      playRewarded(kk, ek) {
        const Ck = this.adUnitIds.rewarded,
          Xk = wk.appBridge.request("ads.showRewarded", {
            placementId: Ck
          });
        ck("rewarded", "ads.showRewarded", Xk, this.muteGameDuring(Xk).then((Ck => {
          let {
            rewarded: Xk
          } = Ck;
          Xk ? kk() : ek()
        }), (kk => {
          console.warn(`AD ${Ck}: AdMob rewarded failed:`, kk), ek()
        })), (kk => {
          let {
            rewarded: ek
          } = kk;
          return ek ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(kk, ek, Ck) {
        const Xk = this.adUnitIds.interstitial,
          Sk = {
            placementId: Xk,
            onCovers: Ck,
            opened: !1,
            skipped: !1
          };
        this.unsettledInterstitials.push(Sk);
        const Tk = wk.appBridge.request("ads.showInterstitial", {
            placementId: Xk
          }),
          ik = () => {
            this.unsettledInterstitials.splice(this.unsettledInterstitials.indexOf(Sk), 1)
          };
        Tk.then(ik, ik);
        ck(ek, "ads.showInterstitial", Tk, this.muteGameDuring(Tk).then((() => {
          kk()
        }), (ek => {
          console.warn(`AD ${Xk}: AdMob interstitial failed:`, ek), kk()
        })), (kk => {
          let {
            shown: ek
          } = kk;
          return ek ? "shown" : Sk.skipped ? "skipped" : "not_shown"
        }))
      }
      cancelSkippedVideoAd() {
        const kk = this.unsettledInterstitials.at(-1);
        if (void 0 === kk || kk.opened || !wk.appBridge.supports("ads", 3)) return;
        kk.skipped = !0;
        const {
          placementId: ek
        } = kk;
        wk.appBridge.request("ads.cancelFullScreenAd", {
          placementId: ek
        }).then((kk => {
          let {
            stopped: Ck
          } = kk;
          console.log(`AD ${ek}: AdMob interstitial skipped, ${Ck?"stopped loading":"already showing or settled"}`)
        }), (kk => {
          console.warn(`AD ${ek}: AdMob interstitial cancel failed:`, kk)
        }))
      }
      renderBanner(kk) {
        var ek;
        const Ck = (0, Uk.c)(kk),
          Xk = this.adUnitIds.banners[Ck];
        if (void 0 === Xk) return;
        const Sk = document.getElementById(kk.divId);
        if (!Sk) return console.warn(`AD ${Ck}: AdMob renderBanner called but div ${kk.divId} is not in DOM`), void this.clearKeptBanner(kk);
        const Tk = Sk.getBoundingClientRect(),
          ik = window.innerWidth,
          Gk = window.innerHeight;
        if (0 === ik || 0 === Gk) return console.warn(`AD ${Ck}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(kk);
        const Vk = (0, ak.c)(kk.alias, Tk.width, Tk.height);
        if (0 === Vk.length) {
          console.log(`AD ${Ck}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${Tk.width}x${Tk.height} slot`);
          const kk = this.bannerPlacementByBloxdId.get(Ck);
          return void(void 0 !== kk && this.dropBanner(Ck, kk))
        }
        const Yk = this.bannerPlacementByBloxdId.get(Ck) === Xk,
          dk = this.keptBloxdIds.has(Ck) && Yk,
          uk = dk ? this.loadedUnitByBloxdId.get(Ck) : void 0,
          Kk = null !== (ek = Vk.find((kk => kk.width === (null === uk || void 0 === uk ? void 0 : uk.width) && kk.height === uk.height))) && void 0 !== ek ? ek : Vk[0],
          Qk = function(kk, ek, Ck) {
            let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
            const Sk = rk(kk.left, kk.right, ek.width, Ck.width),
              Tk = rk(kk.top, kk.bottom, ek.height, Ck.height),
              wk = {
                left: Sk,
                top: Tk,
                right: Sk + ek.width,
                bottom: Tk + ek.height
              };
            return wk.left >= -1 && wk.top >= -1 && wk.right <= Ck.width + 1 && wk.bottom <= Ck.height + 1 ? (0, bk.i)(wk, ek.width * Xk / 2, ek.height * Xk / 2) : {
              left: qk.e.clamp(kk.left, 0, Ck.width),
              top: qk.e.clamp(kk.top, 0, Ck.height),
              right: qk.e.clamp(kk.right, 0, Ck.width),
              bottom: qk.e.clamp(kk.bottom, 0, Ck.height)
            }
          }(Tk, Kk, {
            width: ik,
            height: Gk
          }, ak.b),
          Jk = {
            x1: Qk.left / ik * 100,
            y1: Qk.top / Gk * 100,
            x2: Qk.right / ik * 100,
            y2: Qk.bottom / Gk * 100
          };
        this.keptBloxdIds.delete(Ck), this.bannerPlacementByBloxdId.set(Ck, Xk), this.renderedDivByBloxdId.set(Ck, kk.divId), this.loadedUnitByBloxdId.set(Ck, Kk), console.log(`AD ${Ck}: AdMob renderBanner placementId=${Xk}${dk?" (kept ad)":""} unit=${Kk.width}x${Kk.height} box=`, Jk, "sizes=", Vk), dk || (this.filledPlacements.delete(Xk), this.answers.requested(Xk, Yk && this.loadsAwaitingAnswer.has(Xk)), this.loadsAwaitingAnswer.add(Xk), (0, Rk.g)("site_sdk")), wk.appBridge.emit("ads.showBanner", {
          placementId: Xk,
          ...Jk,
          sizes: Vk
        })
      }
      clearBanner(kk) {
        const ek = (0, Uk.c)(kk),
          Ck = this.bannerPlacementByBloxdId.get(ek);
        if (void 0 === Ck) return;
        const Xk = this.renderedDivByBloxdId.get(ek);
        Xk === kk.divId ? (console.log(`AD ${ek}: AdMob clearBanner placementId=${Ck}`), this.dropBanner(ek, Ck)) : console.log(`AD ${ek}: AdMob clearBanner for ${kk.divId} ignored: the slot's banner is ${Xk}'s`)
      }
      dropBanner(kk, ek) {
        this.answers.closed(ek, this.loadsAwaitingAnswer.has(ek)), this.bannerPlacementByBloxdId.delete(kk), this.renderedDivByBloxdId.delete(kk), this.loadedUnitByBloxdId.delete(kk), this.keptBloxdIds.delete(kk), this.bannerFirstResponseSeen.delete(ek), this.filledPlacements.delete(ek), wk.appBridge.emit("ads.hideBanner", {
          placementId: ek
        })
      }
      isBannerKept(kk) {
        return this.keptBloxdIds.has((0, Uk.c)(kk))
      }
      hideKeepingBanner(kk) {
        const ek = (0, Uk.c)(kk),
          Ck = this.bannerPlacementByBloxdId.get(ek);
        return !(void 0 === Ck || !this.filledPlacements.has(Ck) || !wk.appBridge.supports("ads", 2)) && (this.keptBloxdIds.add(ek), console.log(`AD ${ek}: AdMob hides its banner, keeping the ad, placementId=${Ck}`), wk.appBridge.emit("ads.hideBanner", {
          placementId: Ck,
          keep: !0
        }), !0)
      }
      clearKeptBanner(kk) {
        const ek = (0, Uk.c)(kk),
          Ck = this.bannerPlacementByBloxdId.get(ek);
        this.keptBloxdIds.has(ek) && void 0 !== Ck && (console.log(`AD ${ek}: AdMob drops its kept ad, placementId=${Ck}`), this.dropBanner(ek, Ck))
      }
      isPlacementKept(kk) {
        for (const ek of this.keptBloxdIds)
          if (this.bannerPlacementByBloxdId.get(ek) === kk) return !0;
        return !1
      }
      isPlacementUp(kk) {
        for (const ek of this.bannerPlacementByBloxdId.values())
          if (ek === kk) return !0;
        return !1
      }
      dropKeptAdsOf(kk, ek) {
        for (const Ck of this.keptBloxdIds) this.bannerPlacementByBloxdId.get(Ck) === kk && (console.log(`AD ${Ck}: AdMob drops its kept ad (${ek}), placementId=${kk}`), this.dropBanner(Ck, kk))
      }
      canShowBloxdAd(kk) {
        return !1
      }
    }
  },
  11347: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      f: () => Sk
    });
    let Xk = null;

    function Sk(kk) {
      Xk = kk
    }

    function Tk(kk) {
      return null !== Xk && Xk(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);