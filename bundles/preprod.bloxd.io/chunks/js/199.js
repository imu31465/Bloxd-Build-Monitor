export const id = 199;
export const ids = [199];
export const modules = {
  9641: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      BloxdMsnAccountSdk: () => jD,
      MsnSdkAdaptor: () => hD
    });
    var kD = FD(1717),
      sD = FD(1438),
      UD = FD(6264),
      xD = FD(723),
      dD = FD(2468);
    const uD = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let pD = null;

    function zD() {
      return pD ??= async function() {
        await (0, sD.d)(uD, {}, !1);
        for (let DD = 0; DD < 50 && !window.$msstart; DD++) await (0, xD.I)(100)
      }(), pD
    }
    class jD {
      constructor() {}
      static async setup() {
        if (null !== (0, dD.c)()) return new jD;
        try {
          await Promise.race([zD(), (0, xD.I)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (DD) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", DD), null
        }
        return window.$msstart ? new jD : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const DD = (0, dD.c)();
        if (null !== DD) return DD;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, xD.I)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (JD) {
          return "USER_NOT_CONSENTED" !== (null === JD || void 0 === JD ? void 0 : JD.code) && console.error("Failed to get the signed-in MSN Play player:", JD), null
        }
      }
      async signIn() {
        var DD;
        return null !== (DD = (0, dD.c)()) && void 0 !== DD ? DD : await window.$msstart.signInAsync()
      }
    }
    const tD = 20,
      eD = {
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
      yD = {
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
    class hD extends kD.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await zD(), new hD
      }
      playVideoAd(DD, JD) {
        this.playVideoOrRewarded("video", DD, DD)
      }
      playRewarded(DD, JD) {
        this.playVideoOrRewarded("rewarded", DD, JD)
      }
      canShowBloxdAd(DD) {
        for (const JD in yD)
          if (DD.adId in yD[JD]) return !1;
        return !0
      }
      async renderBanner(DD) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,UD.e)(DD)}: msn placement is already showing so not requesting`);
        const JD = yD[DD.adType][DD.adId];
        if ((0, xD.B)(JD)) return void console.warn(`AD ${(0,UD.e)(DD)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const FD = [];
        for (const kD of JD)
          for (const DD of eD[kD])
            if (DD.width <= window.innerWidth - 40 && DD.height <= window.innerHeight - 40) {
              const JD = {
                placement: kD,
                width: DD.width,
                height: DD.height
              };
              if (!FD.some((DD => GD(JD, DD)))) {
                FD.push(JD);
                break
              }
            } if (FD.length > 0) {
          console.log(`AD ${(0,UD.e)(DD)}: Attempting to show msn units: `, FD);
          const JD = FD.map((DD => `${DD.placement}:${DD.width}x${DD.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, UD.e)(DD),
            renderPromise: window.$msstart.showDisplayAdsAsync(JD).then((() => {
              console.log(`AD ${(0,UD.e)(DD)}: Successfully request msn banner ad`)
            })).catch((JD => {
              console.log(`AD ${(0,UD.e)(DD)}: Error while requesting msn banner ad`, JD)
            }))
          }
        } else console.warn(`AD ${(0,UD.e)(DD)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(DD) {
        null !== this.currentlyShowingBannerPlacement && (0, UD.e)(DD) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,UD.e)(DD)}: Attempting to clear msn banner ads for banner`, DD), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (DD) {
          console.log("AD: Error while clearing all msn banner ads", DD)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(DD, JD, FD) {
        const kD = JD => {
          console.error(`AD: Error while playing MSN ${DD} ad: `, JD), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), FD()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${DD} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const FD = async () => {
            try {
              const FD = await window.$msstart.loadAdsAsync("rewarded" === DD),
                kD = await window.$msstart.showAdsAsync(FD.instanceId);
              this.clearAllBannerAds(), await kD.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${DD} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), JD()
            } catch (FD) {
              kD(FD)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), FD()
        } else kD(`AD: Can't play MSN ${DD} ad because sdk is not loaded`)
      }
    }

    function rD(DD) {
      let JD, FD;
      switch (DD.placement) {
        case "top":
          JD = (window.innerWidth - DD.width) / 2, FD = tD;
          break;
        case "right":
          JD = window.innerWidth - DD.width - tD, FD = window.innerHeight / 2 - DD.height / 2 - 10;
          break;
        case "left":
          JD = tD, FD = window.innerHeight / 2 - DD.height / 2 - 10
      }
      return {
        x1: JD,
        y1: FD,
        x2: JD + DD.width,
        y2: FD + DD.height
      }
    }

    function GD(DD, JD) {
      const FD = rD(DD),
        kD = rD(JD);
      return !(FD.x2 <= kD.x1 || kD.x2 <= FD.x1 || FD.y2 <= kD.y1 || kD.y2 <= FD.y1)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);