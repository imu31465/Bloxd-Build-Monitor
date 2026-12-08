export const id = 174;
export const ids = [174];
export const modules = {
  8815: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      BloxdMsnAccountSdk: () => gP,
      MsnSdkAdaptor: () => zP
    });
    var AP = RP(1635),
      fP = RP(1409),
      sP = RP(5670),
      SP = RP(766),
      GP = RP(2137);
    const lP = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let wP = null;

    function IP() {
      return wP ??= async function() {
        await (0, fP.b)(lP, {}, !1);
        for (let PP = 0; PP < 50 && !window.$msstart; PP++) await (0, SP.P)(100)
      }(), wP
    }
    class gP {
      constructor() {}
      static async setup() {
        if (null !== (0, GP.c)()) return new gP;
        try {
          await Promise.race([IP(), (0, SP.P)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (PP) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", PP), null
        }
        return window.$msstart ? new gP : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const PP = (0, GP.c)();
        if (null !== PP) return PP;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, SP.P)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (JP) {
          return "USER_NOT_CONSENTED" !== (null === JP || void 0 === JP ? void 0 : JP.code) && console.error("Failed to get the signed-in MSN Play player:", JP), null
        }
      }
      async signIn() {
        var PP;
        return null !== (PP = (0, GP.c)()) && void 0 !== PP ? PP : await window.$msstart.signInAsync()
      }
    }
    const jP = 20,
      vP = {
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
      yP = {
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
    class zP extends AP.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await IP(), new zP
      }
      playVideoAd(PP, JP) {
        this.playVideoOrRewarded("video", PP, PP)
      }
      playRewarded(PP, JP) {
        this.playVideoOrRewarded("rewarded", PP, JP)
      }
      canShowBloxdAd(PP) {
        for (const JP in yP)
          if (PP.adId in yP[JP]) return !1;
        return !0
      }
      async renderBanner(PP) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,sP.e)(PP)}: msn placement is already showing so not requesting`);
        const JP = yP[PP.adType][PP.adId];
        if ((0, SP.J)(JP)) return void console.warn(`AD ${(0,sP.e)(PP)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const RP = [];
        for (const AP of JP)
          for (const PP of vP[AP])
            if (PP.width <= window.innerWidth - 40 && PP.height <= window.innerHeight - 40) {
              const JP = {
                placement: AP,
                width: PP.width,
                height: PP.height
              };
              if (!RP.some((PP => xP(JP, PP)))) {
                RP.push(JP);
                break
              }
            } if (RP.length > 0) {
          console.log(`AD ${(0,sP.e)(PP)}: Attempting to show msn units: `, RP);
          const JP = RP.map((PP => `${PP.placement}:${PP.width}x${PP.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, sP.e)(PP),
            renderPromise: window.$msstart.showDisplayAdsAsync(JP).then((() => {
              console.log(`AD ${(0,sP.e)(PP)}: Successfully request msn banner ad`)
            })).catch((JP => {
              console.log(`AD ${(0,sP.e)(PP)}: Error while requesting msn banner ad`, JP)
            }))
          }
        } else console.warn(`AD ${(0,sP.e)(PP)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(PP) {
        null !== this.currentlyShowingBannerPlacement && (0, sP.e)(PP) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,sP.e)(PP)}: Attempting to clear msn banner ads for banner`, PP), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (PP) {
          console.log("AD: Error while clearing all msn banner ads", PP)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(PP, JP, RP) {
        const AP = JP => {
          console.error(`AD: Error while playing MSN ${PP} ad: `, JP), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), RP()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${PP} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const RP = async () => {
            try {
              const RP = await window.$msstart.loadAdsAsync("rewarded" === PP),
                AP = await window.$msstart.showAdsAsync(RP.instanceId);
              this.clearAllBannerAds(), await AP.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${PP} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), JP()
            } catch (RP) {
              AP(RP)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), RP()
        } else AP(`AD: Can't play MSN ${PP} ad because sdk is not loaded`)
      }
    }

    function pP(PP) {
      let JP, RP;
      switch (PP.placement) {
        case "top":
          JP = (window.innerWidth - PP.width) / 2, RP = jP;
          break;
        case "right":
          JP = window.innerWidth - PP.width - jP, RP = window.innerHeight / 2 - PP.height / 2 - 10;
          break;
        case "left":
          JP = jP, RP = window.innerHeight / 2 - PP.height / 2 - 10
      }
      return {
        x1: JP,
        y1: RP,
        x2: JP + PP.width,
        y2: RP + PP.height
      }
    }

    function xP(PP, JP) {
      const RP = pP(PP),
        AP = pP(JP);
      return !(RP.x2 <= AP.x1 || AP.x2 <= RP.x1 || RP.y2 <= AP.y1 || AP.y2 <= RP.y1)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);