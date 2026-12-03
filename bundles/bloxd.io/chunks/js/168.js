export const id = 168;
export const ids = [168];
export const modules = {
  8376: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      BloxdMsnAccountSdk: () => oU,
      MsnSdkAdaptor: () => LU
    });
    var tU = FU(1643),
      aU = FU(1398),
      gU = FU(5521),
      pU = FU(721),
      nU = FU(2137);
    const NU = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let dU = null;

    function AU() {
      return dU ??= async function() {
        await (0, aU.c)(NU, {}, !1);
        for (let UU = 0; UU < 50 && !window.$msstart; UU++) await (0, pU.X)(100)
      }(), dU
    }
    class oU {
      constructor() {}
      static async setup() {
        if (null !== (0, nU.d)()) return new oU;
        try {
          await Promise.race([AU(), (0, pU.X)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (UU) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", UU), null
        }
        return window.$msstart ? new oU : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const UU = (0, nU.d)();
        if (null !== UU) return UU;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, pU.X)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (uU) {
          return "USER_NOT_CONSENTED" !== (null === uU || void 0 === uU ? void 0 : uU.code) && console.error("Failed to get the signed-in MSN Play player:", uU), null
        }
      }
      async signIn() {
        var UU;
        return null !== (UU = (0, nU.d)()) && void 0 !== UU ? UU : await window.$msstart.signInAsync()
      }
    }
    const WU = 20,
      KU = {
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
      xU = {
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
    class LU extends tU.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await AU(), new LU
      }
      playVideoAd(UU, uU) {
        this.playVideoOrRewarded("video", UU, UU)
      }
      playRewarded(UU, uU) {
        this.playVideoOrRewarded("rewarded", UU, uU)
      }
      canShowBloxdAd(UU) {
        for (const uU in xU)
          if (UU.adId in xU[uU]) return !1;
        return !0
      }
      async renderBanner(UU) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,gU.d)(UU)}: msn placement is already showing so not requesting`);
        const uU = xU[UU.adType][UU.adId];
        if ((0, pU.Q)(uU)) return void console.warn(`AD ${(0,gU.d)(UU)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const FU = [];
        for (const tU of uU)
          for (const UU of KU[tU])
            if (UU.width <= window.innerWidth - 40 && UU.height <= window.innerHeight - 40) {
              const uU = {
                placement: tU,
                width: UU.width,
                height: UU.height
              };
              if (!FU.some((UU => bU(uU, UU)))) {
                FU.push(uU);
                break
              }
            } if (FU.length > 0) {
          console.log(`AD ${(0,gU.d)(UU)}: Attempting to show msn units: `, FU);
          const uU = FU.map((UU => `${UU.placement}:${UU.width}x${UU.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, gU.d)(UU),
            renderPromise: window.$msstart.showDisplayAdsAsync(uU).then((() => {
              console.log(`AD ${(0,gU.d)(UU)}: Successfully request msn banner ad`)
            })).catch((uU => {
              console.log(`AD ${(0,gU.d)(UU)}: Error while requesting msn banner ad`, uU)
            }))
          }
        } else console.warn(`AD ${(0,gU.d)(UU)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(UU) {
        null !== this.currentlyShowingBannerPlacement && (0, gU.d)(UU) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,gU.d)(UU)}: Attempting to clear msn banner ads for banner`, UU), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (UU) {
          console.log("AD: Error while clearing all msn banner ads", UU)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(UU, uU, FU) {
        const tU = uU => {
          console.error(`AD: Error while playing MSN ${UU} ad: `, uU), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), FU()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${UU} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const FU = async () => {
            try {
              const FU = await window.$msstart.loadAdsAsync("rewarded" === UU),
                tU = await window.$msstart.showAdsAsync(FU.instanceId);
              this.clearAllBannerAds(), await tU.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${UU} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), uU()
            } catch (FU) {
              tU(FU)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), FU()
        } else tU(`AD: Can't play MSN ${UU} ad because sdk is not loaded`)
      }
    }

    function eU(UU) {
      let uU, FU;
      switch (UU.placement) {
        case "top":
          uU = (window.innerWidth - UU.width) / 2, FU = WU;
          break;
        case "right":
          uU = window.innerWidth - UU.width - WU, FU = window.innerHeight / 2 - UU.height / 2 - 10;
          break;
        case "left":
          uU = WU, FU = window.innerHeight / 2 - UU.height / 2 - 10
      }
      return {
        x1: uU,
        y1: FU,
        x2: uU + UU.width,
        y2: FU + UU.height
      }
    }

    function bU(UU, uU) {
      const FU = eU(UU),
        tU = eU(uU);
      return !(FU.x2 <= tU.x1 || tU.x2 <= FU.x1 || FU.y2 <= tU.y1 || tU.y2 <= FU.y1)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);