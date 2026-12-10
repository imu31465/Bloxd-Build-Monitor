export const id = 186;
export const ids = [186];
export const modules = {
  8897: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      AdMobSdkAdaptor: () => Kf
    });
    var bf = If(1626),
      ef = If(22),
      Lf = If(6448),
      nf = If(2078),
      Ef = If(2115),
      af = If(861),
      df = If(1805),
      sf = If(1820),
      Df = If(1811);

    function zf(ff, tf, If) {
      try {
        (0, sf.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: ff,
          durationMs: (0, Df.c)(tf, af.V),
          ...void 0 !== If && {
            elementValue: If
          },
          ...(0, df.d)()
        })
      } catch (bf) {
        console.error("App ad milestones failed:", bf)
      }
    }
    const uf = new Set(["busy", "unsupported", "notInApp"]);
    const Xf = [];
    let of = !1;

    function Cf(ff) {
      const tf = Xf.find((tf => tf.requestName === ff));
      void 0 === tf || tf.opened || (tf.opened = !0, zf("app_ad_opened", performance.now() - tf.requestedAtMs))
    }

    function wf(ff, tf, If, bf, ef) {
      const Lf = performance.now();
      queueMicrotask((() => {
        ! function(ff, tf, If, bf, ef, Lf) {
          zf("app_ad_requested", If, ff), of || (of = !0, (0, nf.observeAppRequestProgress)(Cf));
          const af = {
            requestName: tf,
            requestedAtMs: If,
            opened: !1
          };
          Xf.push(af);
          let df = !1;
          const sf = () => {
            !df && document.hidden && (df = !0, zf("app_ad_hidden_proxy", performance.now() - If))
          };
          document.addEventListener("visibilitychange", sf);
          let Df = "error";
          bf.then((ff => {
            Df = Lf(ff), Uf(af, sf)
          }), (ff => {
            Df = function(ff) {
              return ff instanceof Ef.d ? "timeout" === ff.code ? "timeout" : uf.has(ff.code) ? "refused" : "error" : "error"
            }(ff), Uf(af, sf)
          })), ef.finally((() => {
            zf("app_ad_closed", performance.now() - If, Df)
          }))
        }(ff, tf, Lf, If, bf, ef)
      }))
    }

    function Uf(ff, tf) {
      document.removeEventListener("visibilitychange", tf), Xf.splice(Xf.indexOf(ff), 1)
    }
    var Jf = If(799),
      rf = If(5814),
      Tf = If(452),
      Of = If(2129);
    const kf = {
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
    class Kf extends bf.b {
      constructor(ff) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = kf[ff], nf.appBridge.on("ads.bannerStatus", (ff => {
          let {
            placementId: tf,
            shown: If,
            error: bf
          } = ff;
          const ef = !this.bannerFirstResponseSeen.has(tf);
          this.bannerFirstResponseSeen.add(tf), ef ? ((0, Of.g)(If), If ? console.log(`AD ${tf}: AdMob banner loaded`) : console.warn(`AD ${tf}: AdMob banner failed to load: ${bf}`)) : If || console.warn(`AD ${tf}: AdMob banner refresh failed: ${bf}`)
        }))
      }
      static async setup() {
        const ff = "mobileIos" === Jf.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${ff}`), new Kf(ff)
      }
      muteGameDuring(ff) {
        return this.fullScreenAdsInFlight++, ef.c.set({
          soundOnFromAd: !1
        }), ff.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (ef.c.set({
            soundOnFromAd: !0
          }), Lf.d.recoverAudio())
        }))
      }
      playRewarded(ff, tf) {
        const If = this.adUnitIds.rewarded,
          bf = nf.appBridge.request("ads.showRewarded", {
            placementId: If
          });
        wf("rewarded", "ads.showRewarded", bf, this.muteGameDuring(bf).then((If => {
          let {
            rewarded: bf
          } = If;
          bf ? ff() : tf()
        }), (ff => {
          console.warn(`AD ${If}: AdMob rewarded failed:`, ff), tf()
        })), (ff => {
          let {
            rewarded: tf
          } = ff;
          return tf ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(ff, tf) {
        const If = this.adUnitIds.interstitial,
          bf = nf.appBridge.request("ads.showInterstitial", {
            placementId: If
          });
        wf(tf, "ads.showInterstitial", bf, this.muteGameDuring(bf).then((() => {
          ff()
        }), (tf => {
          console.warn(`AD ${If}: AdMob interstitial failed:`, tf), ff()
        })), (ff => {
          let {
            shown: tf
          } = ff;
          return tf ? "shown" : "not_shown"
        }))
      }
      renderBanner(ff) {
        const tf = (0, rf.b)(ff),
          If = this.adUnitIds.banners[tf];
        if (void 0 === If) return;
        const bf = document.getElementById(ff.divId);
        if (!bf) return void console.warn(`AD ${tf}: AdMob renderBanner called but div ${ff.divId} is not in DOM`);
        const ef = bf.getBoundingClientRect(),
          Lf = window.innerWidth,
          Ef = window.innerHeight;
        if (0 === Lf || 0 === Ef) return void console.warn(`AD ${tf}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const af = {
          x1: Tf.d.clamp(ef.left / Lf * 100, 0, 100),
          y1: Tf.d.clamp(ef.top / Ef * 100, 0, 100),
          x2: Tf.d.clamp(ef.right / Lf * 100, 0, 100),
          y2: Tf.d.clamp(ef.bottom / Ef * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(tf, If), console.log(`AD ${tf}: AdMob renderBanner placementId=${If} box=`, af), (0, Of.e)("site_sdk"), nf.appBridge.emit("ads.showBanner", {
          placementId: If,
          ...af
        })
      }
      clearBanner(ff) {
        const tf = (0, rf.b)(ff),
          If = this.bannerPlacementByBloxdId.get(tf);
        void 0 !== If && (this.bannerPlacementByBloxdId.delete(tf), this.bannerFirstResponseSeen.delete(If), console.log(`AD ${tf}: AdMob clearBanner placementId=${If}`), nf.appBridge.emit("ads.hideBanner", {
          placementId: If
        }))
      }
      canShowBloxdAd(ff) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);