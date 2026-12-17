export const id = 212;
export const ids = [212];
export const modules = {
  10544: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      BloxdMsnAccountSdk: () => uU,
      MsnSdkAdaptor: () => WU
    });
    var nU = eU(1818),
      FU = eU(1507),
      OU = eU(6657),
      pU = eU(783),
      KU = eU(2412);
    const TU = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let wU = null;

    function qU() {
      return wU ??= async function() {
        await (0, FU.b)(TU, {}, !1);
        for (let UU = 0; UU < 50 && !window.$msstart; UU++) await (0, pU.L)(100)
      }(), wU
    }
    class uU {
      constructor() {}
      static async setup() {
        if (null !== (0, KU.e)()) return new uU;
        try {
          await Promise.race([qU(), (0, pU.L)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (UU) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", UU), null
        }
        return window.$msstart ? new uU : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const UU = (0, KU.e)();
        if (null !== UU) return UU;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, pU.L)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (jU) {
          return "USER_NOT_CONSENTED" !== (null === jU || void 0 === jU ? void 0 : jU.code) && console.error("Failed to get the signed-in MSN Play player:", jU), null
        }
      }
      async signIn() {
        var UU;
        return null !== (UU = (0, KU.e)()) && void 0 !== UU ? UU : await window.$msstart.signInAsync()
      }
      async iap() {
        var UU;
        await qU();
        const jU = null === (UU = window.$msstart) || void 0 === UU ? void 0 : UU.iap;
        if (void 0 === jU) throw new Error("MSN Play's SDK has no in-app purchases");
        return jU
      }
    }
    const AU = 20,
      lU = {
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
      JU = {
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
    class WU extends nU.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await qU(), new WU
      }
      playVideoAd(UU, jU) {
        this.playVideoOrRewarded("video", UU, UU)
      }
      playRewarded(UU, jU) {
        this.playVideoOrRewarded("rewarded", UU, jU)
      }
      canShowBloxdAd(UU) {
        for (const jU in JU)
          if (UU.adId in JU[jU]) return !1;
        return !0
      }
      async renderBanner(UU) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,OU.b)(UU)}: msn placement is already showing so not requesting`);
        const jU = JU[UU.adType][UU.adId];
        if ((0, pU.I)(jU)) return void console.warn(`AD ${(0,OU.b)(UU)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const eU = [];
        for (const nU of jU)
          for (const UU of lU[nU])
            if (UU.width <= window.innerWidth - 40 && UU.height <= window.innerHeight - 40) {
              const jU = {
                placement: nU,
                width: UU.width,
                height: UU.height
              };
              if (!eU.some((UU => zU(jU, UU)))) {
                eU.push(jU);
                break
              }
            } if (eU.length > 0) {
          console.log(`AD ${(0,OU.b)(UU)}: Attempting to show msn units: `, eU);
          const jU = eU.map((UU => `${UU.placement}:${UU.width}x${UU.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, OU.b)(UU),
            renderPromise: window.$msstart.showDisplayAdsAsync(jU).then((() => {
              console.log(`AD ${(0,OU.b)(UU)}: Successfully request msn banner ad`)
            })).catch((jU => {
              console.log(`AD ${(0,OU.b)(UU)}: Error while requesting msn banner ad`, jU)
            }))
          }
        } else console.warn(`AD ${(0,OU.b)(UU)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(UU) {
        null !== this.currentlyShowingBannerPlacement && (0, OU.b)(UU) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,OU.b)(UU)}: Attempting to clear msn banner ads for banner`, UU), await this.clearAllBannerAds())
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
      playVideoOrRewarded(UU, jU, eU) {
        const nU = jU => {
          console.error(`AD: Error while playing MSN ${UU} ad: `, jU), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), eU()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${UU} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const eU = async () => {
            try {
              const eU = await window.$msstart.loadAdsAsync("rewarded" === UU),
                nU = await window.$msstart.showAdsAsync(eU.instanceId);
              this.clearAllBannerAds(), await nU.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${UU} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), jU()
            } catch (eU) {
              nU(eU)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), eU()
        } else nU(`AD: Can't play MSN ${UU} ad because sdk is not loaded`)
      }
    }

    function aU(UU) {
      let jU, eU;
      switch (UU.placement) {
        case "top":
          jU = (window.innerWidth - UU.width) / 2, eU = AU;
          break;
        case "right":
          jU = window.innerWidth - UU.width - AU, eU = window.innerHeight / 2 - UU.height / 2 - 10;
          break;
        case "left":
          jU = AU, eU = window.innerHeight / 2 - UU.height / 2 - 10
      }
      return {
        x1: jU,
        y1: eU,
        x2: jU + UU.width,
        y2: eU + UU.height
      }
    }

    function zU(UU, jU) {
      const eU = aU(UU),
        nU = aU(jU);
      return !(eU.x2 <= nU.x1 || nU.x2 <= eU.x1 || eU.y2 <= nU.y1 || nU.y2 <= eU.y1)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);