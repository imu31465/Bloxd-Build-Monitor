export const id = 172;
export const ids = [172];
export const modules = {
  8014: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      AdMobSdkAdaptor: () => cr
    });
    var pr = tr(1508),
      sr = tr(26),
      Kr = tr(1928),
      Cr = tr(1968),
      br = tr(183),
      kr = tr(1705),
      Sr = tr(1711),
      Rr = tr(1707);

    function Nr(rr, Lr, tr) {
      try {
        (0, Sr.reportClientAnalyticsEvent)({
          type: "milestone",
          milestone: rr,
          durationMs: (0, Rr.d)(Lr, br.R),
          ...void 0 !== tr && {
            elementValue: tr
          },
          ...(0, kr.e)()
        })
      } catch (pr) {
        console.error("App ad milestones failed:", pr)
      }
    }
    const yr = new Set(["busy", "unsupported", "notInApp"]);
    const qr = [];
    let Br = !1;

    function ar(rr) {
      const Lr = qr.find((Lr => Lr.requestName === rr));
      void 0 === Lr || Lr.opened || (Lr.opened = !0, Nr("app_ad_opened", performance.now() - Lr.requestedAtMs))
    }

    function er(rr, Lr, tr, pr, sr) {
      const br = performance.now();
      queueMicrotask((() => {
        ! function(rr, Lr, tr, pr, sr, br) {
          Nr("app_ad_requested", tr, rr), Br || (Br = !0, (0, Kr.g)(ar));
          const kr = {
            requestName: Lr,
            requestedAtMs: tr,
            opened: !1
          };
          qr.push(kr);
          let Sr = !1;
          const Rr = () => {
            !Sr && document.hidden && (Sr = !0, Nr("app_ad_hidden_proxy", performance.now() - tr))
          };
          document.addEventListener("visibilitychange", Rr);
          let er = "error";
          pr.then((rr => {
            er = br(rr), Zr(kr, Rr)
          }), (rr => {
            er = function(rr) {
              return rr instanceof Cr.b ? "timeout" === rr.code ? "timeout" : yr.has(rr.code) ? "refused" : "error" : "error"
            }(rr), Zr(kr, Rr)
          })), sr.finally((() => {
            Nr("app_ad_closed", performance.now() - tr, er)
          }))
        }(rr, Lr, br, tr, pr, sr)
      }))
    }

    function Zr(rr, Lr) {
      document.removeEventListener("visibilitychange", Lr), qr.splice(qr.indexOf(rr), 1)
    }
    var vr = tr(144),
      wr = tr(5067),
      xr = tr(388),
      jr = tr(1980);
    const gr = {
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
    class cr extends pr.d {
      constructor(rr) {
        super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = gr[rr], Kr.b.on("ads.bannerStatus", (rr => {
          let {
            placementId: Lr,
            shown: tr,
            error: pr
          } = rr;
          const sr = !this.bannerFirstResponseSeen.has(Lr);
          this.bannerFirstResponseSeen.add(Lr), sr ? ((0, jr.l)(tr), tr ? console.log(`AD ${Lr}: AdMob banner loaded`) : console.warn(`AD ${Lr}: AdMob banner failed to load: ${pr}`)) : tr || console.warn(`AD ${Lr}: AdMob banner refresh failed: ${pr}`)
        }))
      }
      static async setup() {
        const rr = "mobileIos" === vr.siteUsed ? "mobileIos" : "mobileAndroid";
        return console.log(`AD: AdMobSDK initialised for ${rr}`), new cr(rr)
      }
      muteGameDuring(rr) {
        return this.fullScreenAdsInFlight++, sr.d.set({
          soundOnFromAd: !1
        }), rr.finally((() => {
          this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && sr.d.set({
            soundOnFromAd: !0
          })
        }))
      }
      playRewarded(rr, Lr) {
        const tr = this.adUnitIds.rewarded,
          pr = Kr.b.request("ads.showRewarded", {
            placementId: tr
          });
        er("rewarded", "ads.showRewarded", pr, this.muteGameDuring(pr).then((tr => {
          let {
            rewarded: pr
          } = tr;
          pr ? rr() : Lr()
        }), (rr => {
          console.warn(`AD ${tr}: AdMob rewarded failed:`, rr), Lr()
        })), (rr => {
          let {
            rewarded: Lr
          } = rr;
          return Lr ? "rewarded" : "not_rewarded"
        }))
      }
      playVideoAd(rr, Lr) {
        const tr = this.adUnitIds.interstitial,
          pr = Kr.b.request("ads.showInterstitial", {
            placementId: tr
          });
        er(Lr, "ads.showInterstitial", pr, this.muteGameDuring(pr).then((() => {
          rr()
        }), (Lr => {
          console.warn(`AD ${tr}: AdMob interstitial failed:`, Lr), rr()
        })), (rr => {
          let {
            shown: Lr
          } = rr;
          return Lr ? "shown" : "not_shown"
        }))
      }
      renderBanner(rr) {
        const Lr = (0, wr.e)(rr),
          tr = this.adUnitIds.banners[Lr];
        if (void 0 === tr) return;
        const pr = document.getElementById(rr.divId);
        if (!pr) return void console.warn(`AD ${Lr}: AdMob renderBanner called but div ${rr.divId} is not in DOM`);
        const sr = pr.getBoundingClientRect(),
          Cr = window.innerWidth,
          br = window.innerHeight;
        if (0 === Cr || 0 === br) return void console.warn(`AD ${Lr}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
        const kr = {
          x1: xr.d.clamp(sr.left / Cr * 100, 0, 100),
          y1: xr.d.clamp(sr.top / br * 100, 0, 100),
          x2: xr.d.clamp(sr.right / Cr * 100, 0, 100),
          y2: xr.d.clamp(sr.bottom / br * 100, 0, 100)
        };
        this.bannerPlacementByBloxdId.set(Lr, tr), console.log(`AD ${Lr}: AdMob renderBanner placementId=${tr} box=`, kr), (0, jr.k)("site_sdk"), Kr.b.emit("ads.showBanner", {
          placementId: tr,
          ...kr
        })
      }
      clearBanner(rr) {
        const Lr = (0, wr.e)(rr),
          tr = this.bannerPlacementByBloxdId.get(Lr);
        void 0 !== tr && (this.bannerPlacementByBloxdId.delete(Lr), this.bannerFirstResponseSeen.delete(tr), console.log(`AD ${Lr}: AdMob clearBanner placementId=${tr}`), Kr.b.emit("ads.hideBanner", {
          placementId: tr
        }))
      }
      canShowBloxdAd(rr) {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);