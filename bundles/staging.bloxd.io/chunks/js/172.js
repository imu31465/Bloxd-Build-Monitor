export const id = 172;
export const ids = [172];
export const modules = {
  7924: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      AdMobSdkAdaptor: () => De
    });
    var Be = Pe(1548),
      fe = Pe(24),
      Ee = Pe(1962),
      Ne = Pe(1995),
      Qe = Pe(207),
      Fe = Pe(1735),
      ge = Pe(1745),
      Ue = Pe(1743);

    function Ke(ee, Me, Pe) {
      try {
        (0, ge.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ee,
          durationMs: (0, Ue.c)(Me, Qe.cb),
          ...void 0 !== Pe && {
            elementValue: Pe
          },
          ...(0, Fe.e)()
        })
      } catch (Be) {
        console.error("App ad milestones failed:", Be)
      }
    }
    const ke = new Set(["busy", "unsupported", "notInApp"]);
    const ie = [];
    let de = !1;

    function me(ee) {
      const Me = ie.find((Me => Me.requestName === ee));
      void 0 === Me || Me.opened || (Me.opened = !0, Ke("app_ad_opened", performance.now() - Me.requestedAtMs))
    }

    function Oe(ee, Me, Pe, Be, fe) {
      const Qe = performance.now();
      queueMicrotask((() => {
        ! function(ee, Me, Pe, Be, fe, Qe) {
          Ke("app_ad_requested", Pe, ee), de || (de = !0, (0, Ee.l)(me));
          const Fe = {
            requestName: Me,
            requestedAtMs: Pe,
            opened: !1
          };
          ie.push(Fe);
          let ge = !1;
          const Ue = () => {
            !ge && document.hidden && (ge = !0, Ke("app_ad_hidden_proxy", performance.now() - Pe))
          };
          document.addEventListener("visibilitychange", Ue);
          let Oe = "error";
          Be.then((ee => {
            Oe = Qe(ee), Re(Fe, Ue)
          }), (ee => {
            Oe = function(ee) {
              return ee instanceof Ne.c ? "timeout" === ee.code ? "timeout" : ke.has(ee.code) ? "refused" : "error" : "error"
            }(ee), Re(Fe, Ue)
          })), fe.finally((() => {
            Ke("app_ad_closed", performance.now() - Pe, Oe)
          }))
        }(ee, Me, Qe, Pe, Be, fe)
      }))
    }

    function Re(ee, Me) {
      document.removeEventListener("visibilitychange", Me), ie.splice(ie.indexOf(ee), 1)
    }
    var ue = Pe(151),
      Ze = Pe(4943),
      Se = Pe(349),
      re = Pe(2016);
    const Ie = {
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
    class De extends Be.e {
      constructor(ee) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = Ie[ee], Ee.e.on("ads.bannerStatus", (ee => {
          let {
            placementId: Me,
            shown: Pe,
            error: Be
          } = ee;
          const fe = !this.bannerFirstResponseSeen.has(Me);
          this.bannerFirstResponseSeen.add(Me), fe ? ((0, re.l)(Pe), Pe ? console.log(`AD ${Me}: AdMob banner loaded`) : console.warn(`AD ${Me}: AdMob banner failed to load: ${Be}`)) : Pe || console.warn(`AD ${Me}: AdMob banner refresh failed: ${Be}`)
        }))
      }
      static async setup() {
        const ee = "mobileIos" === ue.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ee}`), new De(ee)
      }
      muteGameDuring(ee) {
        return this.fullScreenAdsInFlight++, fe.d.set({
          soundOnFromAd: !1
        }), ee.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && fe.d.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(ee, Me) {
        const Pe = this.adUnitIds.rewarded,
          Be = Ee.e.request("ads.showRewarded", {
            placementId: Pe
          });
        Oe("rewarded", "ads.showRewarded", Be, this.muteGameDuring(Be).then((Pe => {
          let {
            rewarded: Be
          } = Pe;
          Be ? ee() : Me()
        }), (ee => {
          console.warn(`AD ${Pe}: AdMob rewarded failed:`, ee), Me()
        })), (ee => {
          let {
            rewarded: Me
          } = ee;
          return Me ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ee, Me) {
        const Pe = this.adUnitIds.interstitial,
          Be = Ee.e.request("ads.showInterstitial", {
            placementId: Pe
          });
        Oe(Me, "ads.showInterstitial", Be, this.muteGameDuring(Be).then((() => {
          ee()
        }), (Me => {
          console.warn(`AD ${Pe}: AdMob interstitial failed:`, Me), ee()
        })), (ee => {
          let {
            shown: Me
          } = ee;
          return Me ? "shown" : "not_shown"
        }))
      }
      renderBanner(ee) {
        const Me = (0, Ze.b)(ee),
          Pe = this.adUnitIds.banners[Me];
        if (void 0 === Pe) return;
        const Be = document.getElementById(ee.divId);
        if (!Be) return void console.warn(`AD ${Me}: AdMob renderBanner called but div ${ee.divId} is not in DOM`);
        const fe = Be.getBoundingClientRect(),
          Ne = window.innerWidth,
          Qe = window.innerHeight;
        if (0 === Ne || 0 === Qe) return void console.warn(`AD ${Me}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const Fe = {
          x1: Se.b.clamp(fe.left / Ne * 100, 0, 100),
          y1: Se.b.clamp(fe.top / Qe * 100, 0, 100),
          x2: Se.b.clamp(fe.right / Ne * 100, 0, 100),
          y2: Se.b.clamp(fe.bottom / Qe * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Me, Pe), console.log(`AD ${Me}: AdMob renderBanner placementId=${Pe} box=`, Fe), (0, re.h)("site_sdk"), Ee.e.emit("ads.showBanner", {
          placementId: Pe,
          ...Fe
        })
      }
      clearBanner(ee) {
        const Me = (0, Ze.b)(ee),
          Pe = this.bannerPlacementByBloxdId.get(Me);
        void 0 !== Pe && (this.bannerPlacementByBloxdId.delete(Me), this.bannerFirstResponseSeen.delete(Pe), console.log(`AD ${Me}: AdMob clearBanner placementId=${Pe}`), Ee.e.emit("ads.hideBanner", {
          placementId: Pe
        }))
      }
      canShowBloxdAd(ee) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);