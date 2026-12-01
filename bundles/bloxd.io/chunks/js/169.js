export const id = 169;
export const ids = [169];
export const modules = {
  7912: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      BloxdMsnAccountSdk: () => Ke,
      MsnSdkAdaptor: () => me
    });
    var Be = Pe(1548),
      fe = Pe(1333),
      Ee = Pe(4943),
      Ne = Pe(666),
      Qe = Pe(2009);
    const Fe = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let ge = null;

    function Ue() {
      return ge ??= async function() {
        await (0, fe.e)(Fe, {}, !1);
        for (let ee = 0; ee < 50 && !window.$msstart; ee++) await (0, Ne.T)(100)
      }(), ge
    }
    class Ke {
      constructor() {}
      static async setup() {
        if (null !== (0, Qe.b)()) return new Ke;
        try {
          await Promise.race([Ue(), (0, Ne.T)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ee) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ee), null
        }
        return window.$msstart ? new Ke : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ee = (0, Qe.b)();
        if (null !== ee) return ee;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Ne.T)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Me) {
          return "USER_NOT_CONSENTED" !== (null === Me || void 0 === Me ? void 0 : Me.code) && console.error("Failed to get the signed-in MSN Play player:", Me), null
        }
      }
      async signIn() {
        var ee;
        return null !== (ee = (0, Qe.b)()) && void 0 !== ee ? ee : await window.$msstart.signInAsync()
      }
    }
    const ke = 20,
      ie = {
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
      de = {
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
    class me extends Be.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Ue(), new me
      }
      playVideoAd(ee, Me) {
        this.playVideoOrRewarded("video", ee, ee)
      }
      playRewarded(ee, Me) {
        this.playVideoOrRewarded("rewarded", ee, Me)
      }
      canShowBloxdAd(ee) {
        for (const Me in de)
          if (ee.adId in de[Me]) return !1;
        return !0
      }
      async renderBanner(ee) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Ee.b)(ee)}: msn placement is already showing so not requesting`);
        const Me = de[ee.adType][ee.adId];
        if ((0, Ne.M)(Me)) return void console.warn(`AD ${(0,Ee.b)(ee)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Pe = [];
        for (const Be of Me)
          for (const ee of ie[Be])
            if (ee.width <= window.innerWidth - 40 && ee.height <= window.innerHeight - 40) {
              const Me = {
                placement: Be,
                width: ee.width,
                height: ee.height
              };
              if (!Pe.some((ee => Re(Me, ee)))) {
                Pe.push(Me);
                break
              }
            } if (Pe.length > 0) {
          console.log(`AD ${(0,Ee.b)(ee)}: Attempting to show msn units: `, Pe);
          const Me = Pe.map((ee => `${ee.placement}:${ee.width}x${ee.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Ee.b)(ee),
            renderPromise: window.$msstart.showDisplayAdsAsync(Me).then((() => {
              console.log(`AD ${(0,Ee.b)(ee)}: Successfully request msn banner ad`)
            })).catch((Me => {
              console.log(`AD ${(0,Ee.b)(ee)}: Error while requesting msn banner ad`, Me)
            }))
          }
        } else console.warn(`AD ${(0,Ee.b)(ee)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ee) {
        null !== this.currentlyShowingBannerPlacement && (0, Ee.b)(ee) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Ee.b)(ee)}: Attempting to clear msn banner ads for banner`, ee), await this.clearAllBannerAds())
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
      playVideoOrRewarded(ee, Me, Pe) {
        const Be = Me => {
          console.error(`AD: Error while playing MSN ${ee} ad: `, Me), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Pe()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ee} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Pe = async () => {
            try {
              const Pe = await window.$msstart.loadAdsAsync("rewarded" === ee),
                Be = await window.$msstart.showAdsAsync(Pe.instanceId);
              this.clearAllBannerAds(), await Be.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ee} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Me()
            } catch (Pe) {
              Be(Pe)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Pe()
        } else Be(`AD: Can't play MSN ${ee} ad because sdk is not loaded`)
      }
    }

    function Oe(ee) {
      let Me, Pe;
      switch (ee.placement) {
        case "top":
          Me = (window.innerWidth - ee.width) / 2, Pe = ke;
          break;
        case "right":
          Me = window.innerWidth - ee.width - ke, Pe = window.innerHeight / 2 - ee.height / 2 - 10;
          break;
        case "left":
          Me = ke, Pe = window.innerHeight / 2 - ee.height / 2 - 10
      }
      return {
        x1: Me,
        y1: Pe,
        x2: Me + ee.width,
        y2: Pe + ee.height
      }
    }

    function Re(ee, Me) {
      const Pe = Oe(ee),
        Be = Oe(Me);
      return !(Pe.x2 <= Be.x1 || Be.x2 <= Pe.x1 || Pe.y2 <= Be.y1 || Be.y2 <= Pe.y1)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);