export const id = 168;
export const ids = [168];
export const modules = {
  8488: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      BloxdMsnAccountSdk: () => AI,
      MsnSdkAdaptor: () => qI
    });
    var WI = sI(1678),
      QI = sI(1448),
      TI = sI(5450),
      eI = sI(744),
      gI = sI(2181);
    const MI = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let OI = null;

    function lI() {
      return OI ??= async function() {
        await (0, QI.b)(MI, {}, !1);
        for (let II = 0; II < 50 && !window.$msstart; II++) await (0, eI.V)(100)
      }(), OI
    }
    class AI {
      constructor() {}
      static async setup() {
        if (null !== (0, gI.b)()) return new AI;
        try {
          await Promise.race([lI(), (0, eI.V)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (II) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", II), null
        }
        return window.$msstart ? new AI : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const II = (0, gI.b)();
        if (null !== II) return II;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, eI.V)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (RI) {
          return "USER_NOT_CONSENTED" !== (null === RI || void 0 === RI ? void 0 : RI.code) && console.error("Failed to get the signed-in MSN Play player:", RI), null
        }
      }
      async signIn() {
        var II;
        return null !== (II = (0, gI.b)()) && void 0 !== II ? II : await window.$msstart.signInAsync()
      }
    }
    const cI = 20,
      zI = {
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
      JI = {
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
    class qI extends WI.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await lI(), new qI
      }
      playVideoAd(II, RI) {
        this.playVideoOrRewarded("video", II, II)
      }
      playRewarded(II, RI) {
        this.playVideoOrRewarded("rewarded", II, RI)
      }
      canShowBloxdAd(II) {
        for (const RI in JI)
          if (II.adId in JI[RI]) return !1;
        return !0
      }
      async renderBanner(II) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,TI.b)(II)}: msn placement is already showing so not requesting`);
        const RI = JI[II.adType][II.adId];
        if ((0, eI.L)(RI)) return void console.warn(`AD ${(0,TI.b)(II)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const sI = [];
        for (const WI of RI)
          for (const II of zI[WI])
            if (II.width <= window.innerWidth - 40 && II.height <= window.innerHeight - 40) {
              const RI = {
                placement: WI,
                width: II.width,
                height: II.height
              };
              if (!sI.some((II => wI(RI, II)))) {
                sI.push(RI);
                break
              }
            } if (sI.length > 0) {
          console.log(`AD ${(0,TI.b)(II)}: Attempting to show msn units: `, sI);
          const RI = sI.map((II => `${II.placement}:${II.width}x${II.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, TI.b)(II),
            renderPromise: window.$msstart.showDisplayAdsAsync(RI).then((() => {
              console.log(`AD ${(0,TI.b)(II)}: Successfully request msn banner ad`)
            })).catch((RI => {
              console.log(`AD ${(0,TI.b)(II)}: Error while requesting msn banner ad`, RI)
            }))
          }
        } else console.warn(`AD ${(0,TI.b)(II)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(II) {
        null !== this.currentlyShowingBannerPlacement && (0, TI.b)(II) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,TI.b)(II)}: Attempting to clear msn banner ads for banner`, II), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (II) {
          console.log("AD: Error while clearing all msn banner ads", II)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(II, RI, sI) {
        const WI = RI => {
          console.error(`AD: Error while playing MSN ${II} ad: `, RI), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), sI()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const sI = async () => {
            try {
              const sI = await window.$msstart.loadAdsAsync("rewarded" === II),
                WI = await window.$msstart.showAdsAsync(sI.instanceId);
              this.clearAllBannerAds(), await WI.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), RI()
            } catch (sI) {
              WI(sI)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), sI()
        } else WI(`AD: Can't play MSN ${II} ad because sdk is not loaded`)
      }
    }

    function XI(II) {
      let RI, sI;
      switch (II.placement) {
        case "top":
          RI = (window.innerWidth - II.width) / 2, sI = cI;
          break;
        case "right":
          RI = window.innerWidth - II.width - cI, sI = window.innerHeight / 2 - II.height / 2 - 10;
          break;
        case "left":
          RI = cI, sI = window.innerHeight / 2 - II.height / 2 - 10
      }
      return {
        x1: RI,
        y1: sI,
        x2: RI + II.width,
        y2: sI + II.height
      }
    }

    function wI(II, RI) {
      const sI = XI(II),
        WI = XI(RI);
      return !(sI.x2 <= WI.x1 || WI.x2 <= sI.x1 || sI.y2 <= WI.y1 || WI.y2 <= sI.y1)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);