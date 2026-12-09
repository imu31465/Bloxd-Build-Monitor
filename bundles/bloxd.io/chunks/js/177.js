export const id = 177;
export const ids = [177];
export const modules = {
  8774: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      AdMobSdkAdaptor: () => Ge
    });
    var le = je(1622),
      Me = je(20),
      ae = je(6330),
      Re = je(2060),
      ne = je(2086),
      Ye = je(856),
      re = je(1823),
      oe = je(1834),
      Ke = je(1832);

    function ie(ee, Qe, je) {
      try {
        (0, oe.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ee,
          durationMs: (0, Ke.c)(Qe, Ye.Q),
          ...void 0 !== je && {
            elementValue: je
          },
          ...(0, re.b)()
        })
      } catch (le) {
        console.error("App ad milestones failed:", le)
      }
    }
    const Ae = new Set(["busy", "unsupported", "notInApp"]);
    const we = [];
    let fe = !1;

    function Ne(ee) {
      const Qe = we.find((Qe => Qe.requestName === ee));
      void 0 === Qe || Qe.opened || (Qe.opened = !0, ie("app_ad_opened", performance.now() - Qe.requestedAtMs))
    }

    function Pe(ee, Qe, je, le, Me) {
      const ae = performance.now();
      queueMicrotask((() => {
        ! function(ee, Qe, je, le, Me, ae) {
          ie("app_ad_requested", je, ee), fe || (fe = !0, (0, Re.observeAppRequestProgress)(Ne));
          const Ye = {
            requestName: Qe,
            requestedAtMs: je,
            opened: !1
          };
          we.push(Ye);
          let re = !1;
          const oe = () => {
            !re && document.hidden && (re = !0, ie("app_ad_hidden_proxy", performance.now() - je))
          };
          document.addEventListener("visibilitychange", oe);
          let Ke = "error";
          le.then((ee => {
            Ke = ae(ee), me(Ye, oe)
          }), (ee => {
            Ke = function(ee) {
              return ee instanceof ne.e ? "timeout" === ee.code ? "timeout" : Ae.has(ee.code) ? "refused" : "error" : "error"
            }(ee), me(Ye, oe)
          })), Me.finally((() => {
            ie("app_ad_closed", performance.now() - je, Ke)
          }))
        }(ee, Qe, ae, je, le, Me)
      }))
    }

    function me(ee, Qe) {
      document.removeEventListener("visibilitychange", Qe), we.splice(we.indexOf(ee), 1)
    }
    var pe = je(799),
      ce = je(5636),
      ve = je(450),
      Se = je(2107);
    const he = {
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
    class Ge extends le.c {
      constructor(ee) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = he[ee], Re.appBridge.on("ads.bannerStatus", (ee => {
          let {
            placementId: Qe,
            shown: je,
            error: le
          } = ee;
          const Me = !this.bannerFirstResponseSeen.has(Qe);
          this.bannerFirstResponseSeen.add(Qe), Me ? ((0, Se.k)(je), je ? console.log(`AD ${Qe}: AdMob banner loaded`) : console.warn(`AD ${Qe}: AdMob banner failed to load: ${le}`)) : je || console.warn(`AD ${Qe}: AdMob banner refresh failed: ${le}`)
        }))
      }
      static async setup() {
        const ee = "mobileIos" === pe.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ee}`), new Ge(ee)
      }
      muteGameDuring(ee) {
        return this.fullScreenAdsInFlight++, Me.d.set({
          soundOnFromAd: !1
        }), ee.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Me.d.set({
            soundOnFromAd: !0
          }), ae.c.recoverAudio())
        }))
      }
      playRewarded(ee, Qe) {
        const je = this.adUnitIds.rewarded,
          le = Re.appBridge.request("ads.showRewarded", {
            placementId: je
          });
        Pe("rewarded", "ads.showRewarded", le, this.muteGameDuring(le).then((je => {
          let {
            rewarded: le
          } = je;
          le ? ee() : Qe()
        }), (ee => {
          console.warn(`AD ${je}: AdMob rewarded failed:`, ee), Qe()
        })), (ee => {
          let {
            rewarded: Qe
          } = ee;
          return Qe ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ee, Qe) {
        const je = this.adUnitIds.interstitial,
          le = Re.appBridge.request("ads.showInterstitial", {
            placementId: je
          });
        Pe(Qe, "ads.showInterstitial", le, this.muteGameDuring(le).then((() => {
          ee()
        }), (Qe => {
          console.warn(`AD ${je}: AdMob interstitial failed:`, Qe), ee()
        })), (ee => {
          let {
            shown: Qe
          } = ee;
          return Qe ? "shown" : "not_shown"
        }))
      }
      renderBanner(ee) {
        const Qe = (0, ce.d)(ee),
          je = this.adUnitIds.banners[Qe];
        if (void 0 === je) return;
        const le = document.getElementById(ee.divId);
        if (!le) return void console.warn(`AD ${Qe}: AdMob renderBanner called but div ${ee.divId} is not in DOM`);
        const Me = le.getBoundingClientRect(),
          ae = window.innerWidth,
          ne = window.innerHeight;
        if (0 === ae || 0 === ne) return void console.warn(`AD ${Qe}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const Ye = {
          x1: ve.c.clamp(Me.left / ae * 100, 0, 100),
          y1: ve.c.clamp(Me.top / ne * 100, 0, 100),
          x2: ve.c.clamp(Me.right / ae * 100, 0, 100),
          y2: ve.c.clamp(Me.bottom / ne * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Qe, je), console.log(`AD ${Qe}: AdMob renderBanner placementId=${je} box=`, Ye), (0, Se.j)("site_sdk"), Re.appBridge.emit("ads.showBanner", {
          placementId: je,
          ...Ye
        })
      }
      clearBanner(ee) {
        const Qe = (0, ce.d)(ee),
          je = this.bannerPlacementByBloxdId.get(Qe);
        void 0 !== je && (this.bannerPlacementByBloxdId.delete(Qe), this.bannerFirstResponseSeen.delete(je), console.log(`AD ${Qe}: AdMob clearBanner placementId=${je}`), Re.appBridge.emit("ads.hideBanner", {
          placementId: je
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