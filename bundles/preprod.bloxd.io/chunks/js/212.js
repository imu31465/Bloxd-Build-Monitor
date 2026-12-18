export const id = 212;
export const ids = [212];
export const modules = {
  10385: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      BloxdMsnAccountSdk: () => xe,
      MsnSdkAdaptor: () => he
    });
    var Me = Ne(1811),
      qe = Ne(1515),
      ye = Ne(6528),
      Ye = Ne(755),
      te = Ne(2388);
    const le = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let se = null;

    function Qe() {
      return se ??= async function() {
        await (0, qe.d)(le, {}, !1);
        for (let ee = 0; ee < 50 && !window.$msstart; ee++) await (0, Ye.E)(100)
      }(), se
    }
    class xe {
      constructor() {}
      static async setup() {
        if (null !== (0, te.c)()) return new xe;
        try {
          await Promise.race([Qe(), (0, Ye.E)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ee) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ee), null
        }
        return window.$msstart ? new xe : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ee = (0, te.c)();
        if (null !== ee) return ee;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Ye.E)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Pe) {
          return "USER_NOT_CONSENTED" !== (null === Pe || void 0 === Pe ? void 0 : Pe.code) && console.error("Failed to get the signed-in MSN Play player:", Pe), null
        }
      }
      async signIn() {
        var ee;
        return null !== (ee = (0, te.c)()) && void 0 !== ee ? ee : await window.$msstart.signInAsync()
      }
      async iap() {
        var ee;
        await Qe();
        const Pe = null === (ee = window.$msstart) || void 0 === ee ? void 0 : ee.iap;
        if (void 0 === Pe) throw new Error("MSN Play's SDK has no in-app purchases");
        return Pe
      }
    }
    const Re = 20,
      Le = {
        top: [{
          width: 970,
          height: 250
        }, {
          width: 728,
          height: 90
        }, {
          width: 320,
          height: 50
        }],
        right: [{
          width: 300,
          height: 600
        }, {
          width: 160,
          height: 600
        }, {
          width: 300,
          height: 250
        }, {
          width: 320,
          height: 50
        }],
        left: [{
          width: 300,
          height: 600
        }, {
          width: 160,
          height: 600
        }, {
          width: 300,
          height: 250
        }, {
          width: 320,
          height: 50
        }]
      },
      me = {
        leaderboard: {
          1: ["right", "left"],
          5: ["top", "left"]
        },
        square: {
          1: []
        },
        skyscraper: {
          2: []
        }
      };
    class he extends Me.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Qe(), new he
      }
      playVideoAd(ee, Pe) {
        this.playVideoOrRewarded("video", ee, ee)
      }
      playRewarded(ee, Pe) {
        this.playVideoOrRewarded("rewarded", ee, Pe)
      }
      canShowBloxdAd(ee) {
        for (const Pe in me)
          if (ee.adId in me[Pe]) return !1;
        return !0
      }
      async renderBanner(ee) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,ye.c)(ee)}: msn placement is already showing so not requesting`);
        const Pe = me[ee.adType][ee.adId];
        if ((0, Ye.B)(Pe)) return void console.warn(`AD ${(0,ye.c)(ee)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Ne = [];
        for (const Me of Pe)
          for (const ee of Le[Me])
            if (ee.width <= window.innerWidth - 40 && ee.height <= window.innerHeight - 40) {
              const Pe = {
                placement: Me,
                width: ee.width,
                height: ee.height
              };
              if (!Ne.some((ee => He(Pe, ee)))) {
                Ne.push(Pe);
                break
              }
            } if (Ne.length > 0) {
          console.log(`AD ${(0,ye.c)(ee)}: Attempting to show msn units: `, Ne);
          const Pe = Ne.map((ee => `${ee.placement}:${ee.width}x${ee.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, ye.c)(ee),
            renderPromise: window.$msstart.showDisplayAdsAsync(Pe).then((() => {
              console.log(`AD ${(0,ye.c)(ee)}: Successfully request msn banner ad`)
            })).catch((Pe => {
              console.log(`AD ${(0,ye.c)(ee)}: Error while requesting msn banner ad`, Pe)
            }))
          }
        } else console.warn(`AD ${(0,ye.c)(ee)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ee) {
        null !== this.currentlyShowingBannerPlacement && (0, ye.c)(ee) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,ye.c)(ee)}: Attempting to clear msn banner ads for banner`, ee), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (ee) {
          console.log("AD: Error while clearing all msn banner ads", ee)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(ee, Pe, Ne) {
        const Me = Pe => {
          console.error(`AD: Error while playing MSN ${ee} ad: `, Pe), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Ne()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ee} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Ne = async () => {
            try {
              const Ne = await window.$msstart.loadAdsAsync("rewarded" === ee),
                Me = await window.$msstart.showAdsAsync(Ne.instanceId);
              this.clearAllBannerAds(), await Me.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ee} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Pe()
            } catch (Ne) {
              Me(Ne)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Ne()
        } else Me(`AD: Can't play MSN ${ee} ad because sdk is not loaded`)
      }
    }

    function ue(ee) {
      let Pe, Ne;
      switch (ee.placement) {
        case "top":
          Pe = (window.innerWidth - ee.width) / 2, Ne = Re;
          break;
        case "right":
          Pe = window.innerWidth - ee.width - Re, Ne = window.innerHeight / 2 - ee.height / 2 - 10;
          break;
        case "left":
          Pe = Re, Ne = window.innerHeight / 2 - ee.height / 2 - 10
      }
      return {
        x1: Pe,
        y1: Ne,
        x2: Pe + ee.width,
        y2: Ne + ee.height
      }
    }

    function He(ee, Pe) {
      const Ne = ue(ee),
        Me = ue(Pe);
      return !(Ne.x2 <= Me.x1 || Me.x2 <= Ne.x1 || Ne.y2 <= Me.y1 || Me.y2 <= Ne.y1)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);