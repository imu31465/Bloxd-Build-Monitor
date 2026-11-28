export const id = 169;
export const ids = [169];
export const modules = {
  7796: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      BloxdMsnAccountSdk: () => hJ,
      MsnSdkAdaptor: () => tJ
    });
    var eJ = cJ(1382),
      sJ = cJ(1191),
      nJ = cJ(4813),
      WJ = cJ(640),
      PJ = cJ(1862);
    const xJ = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let FJ = null;

    function iJ() {
      return FJ ??= async function() {
        await (0, sJ.c)(xJ, {}, !1);
        for (let JJ = 0; JJ < 50 && !window.$msstart; JJ++) await (0, WJ.M)(100)
      }(), FJ
    }
    class hJ {
      constructor() {}
      static async setup() {
        if (null !== (0, PJ.b)()) return new hJ;
        try {
          await Promise.race([iJ(), (0, WJ.M)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (JJ) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", JJ), null
        }
        return window.$msstart ? new hJ : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const JJ = (0, PJ.b)();
        if (null !== JJ) return JJ;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, WJ.M)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (ZJ) {
          return "USER_NOT_CONSENTED" !== (null === ZJ || void 0 === ZJ ? void 0 : ZJ.code) && console.error("Failed to get the signed-in MSN Play player:", ZJ), null
        }
      }
      async signIn() {
        var JJ;
        return null !== (JJ = (0, PJ.b)()) && void 0 !== JJ ? JJ : await window.$msstart.signInAsync()
      }
    }
    const SJ = 20,
      RJ = {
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
      CJ = {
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
    class tJ extends eJ.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await iJ(), new tJ
      }
      playVideoAd(JJ, ZJ) {
        this.playVideoOrRewarded("video", JJ, JJ)
      }
      playRewarded(JJ, ZJ) {
        this.playVideoOrRewarded("rewarded", JJ, ZJ)
      }
      canShowBloxdAd(JJ) {
        for (const ZJ in CJ)
          if (JJ.adId in CJ[ZJ]) return !1;
        return !0
      }
      async renderBanner(JJ) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,nJ.c)(JJ)}: msn placement is already showing so not requesting`);
        const ZJ = CJ[JJ.adType][JJ.adId];
        if ((0, WJ.G)(ZJ)) return void console.warn(`AD ${(0,nJ.c)(JJ)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const cJ = [];
        for (const eJ of ZJ)
          for (const JJ of RJ[eJ])
            if (JJ.width <= window.innerWidth - 40 && JJ.height <= window.innerHeight - 40) {
              const ZJ = {
                placement: eJ,
                width: JJ.width,
                height: JJ.height
              };
              if (!cJ.some((JJ => pJ(ZJ, JJ)))) {
                cJ.push(ZJ);
                break
              }
            } if (cJ.length > 0) {
          console.log(`AD ${(0,nJ.c)(JJ)}: Attempting to show msn units: `, cJ);
          const ZJ = cJ.map((JJ => `${JJ.placement}:${JJ.width}x${JJ.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, nJ.c)(JJ),
            renderPromise: window.$msstart.showDisplayAdsAsync(ZJ).then((() => {
              console.log(`AD ${(0,nJ.c)(JJ)}: Successfully request msn banner ad`)
            })).catch((ZJ => {
              console.log(`AD ${(0,nJ.c)(JJ)}: Error while requesting msn banner ad`, ZJ)
            }))
          }
        } else console.warn(`AD ${(0,nJ.c)(JJ)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(JJ) {
        null !== this.currentlyShowingBannerPlacement && (0, nJ.c)(JJ) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,nJ.c)(JJ)}: Attempting to clear msn banner ads for banner`, JJ), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (JJ) {
          console.log("AD: Error while clearing all msn banner ads", JJ)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(JJ, ZJ, cJ) {
        const eJ = ZJ => {
          console.error(`AD: Error while playing MSN ${JJ} ad: `, ZJ), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), cJ()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${JJ} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const cJ = async () => {
            try {
              const cJ = await window.$msstart.loadAdsAsync("rewarded" === JJ),
                eJ = await window.$msstart.showAdsAsync(cJ.instanceId);
              this.clearAllBannerAds(), await eJ.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${JJ} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ZJ()
            } catch (cJ) {
              eJ(cJ)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), cJ()
        } else eJ(`AD: Can't play MSN ${JJ} ad because sdk is not loaded`)
      }
    }

    function gJ(JJ) {
      let ZJ, cJ;
      switch (JJ.placement) {
        case "top":
          ZJ = (window.innerWidth - JJ.width) / 2, cJ = SJ;
          break;
        case "right":
          ZJ = window.innerWidth - JJ.width - SJ, cJ = window.innerHeight / 2 - JJ.height / 2 - 10;
          break;
        case "left":
          ZJ = SJ, cJ = window.innerHeight / 2 - JJ.height / 2 - 10
      }
      return {
        x1: ZJ,
        y1: cJ,
        x2: ZJ + JJ.width,
        y2: cJ + JJ.height
      }
    }

    function pJ(JJ, ZJ) {
      const cJ = gJ(JJ),
        eJ = gJ(ZJ);
      return !(cJ.x2 <= eJ.x1 || eJ.x2 <= cJ.x1 || cJ.y2 <= eJ.y1 || eJ.y2 <= cJ.y1)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);