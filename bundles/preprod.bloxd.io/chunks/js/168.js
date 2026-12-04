export const id = 168;
export const ids = [168];
export const modules = {
  8515: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      BloxdMsnAccountSdk: () => GF,
      MsnSdkAdaptor: () => zF
    });
    var KF = IF(1579),
      sF = IF(1373),
      AF = IF(5289),
      uF = IF(741),
      iF = IF(2015);
    const bF = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let oF = null;

    function rF() {
      return oF ??= async function() {
        await (0, sF.e)(bF, {}, !1);
        for (let FF = 0; FF < 50 && !window.$msstart; FF++) await (0, uF.G)(100)
      }(), oF
    }
    class GF {
      constructor() {}
      static async setup() {
        if (null !== (0, iF.d)()) return new GF;
        try {
          await Promise.race([rF(), (0, uF.G)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (FF) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", FF), null
        }
        return window.$msstart ? new GF : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const FF = (0, iF.d)();
        if (null !== FF) return FF;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, uF.G)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (cF) {
          return "USER_NOT_CONSENTED" !== (null === cF || void 0 === cF ? void 0 : cF.code) && console.error("Failed to get the signed-in MSN Play player:", cF), null
        }
      }
      async signIn() {
        var FF;
        return null !== (FF = (0, iF.d)()) && void 0 !== FF ? FF : await window.$msstart.signInAsync()
      }
    }
    const kF = 20,
      QF = {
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
      YF = {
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
    class zF extends KF.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await rF(), new zF
      }
      playVideoAd(FF, cF) {
        this.playVideoOrRewarded("video", FF, FF)
      }
      playRewarded(FF, cF) {
        this.playVideoOrRewarded("rewarded", FF, cF)
      }
      canShowBloxdAd(FF) {
        for (const cF in YF)
          if (FF.adId in YF[cF]) return !1;
        return !0
      }
      async renderBanner(FF) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,AF.d)(FF)}: msn placement is already showing so not requesting`);
        const cF = YF[FF.adType][FF.adId];
        if ((0, uF.y)(cF)) return void console.warn(`AD ${(0,AF.d)(FF)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const IF = [];
        for (const KF of cF)
          for (const FF of QF[KF])
            if (FF.width <= window.innerWidth - 40 && FF.height <= window.innerHeight - 40) {
              const cF = {
                placement: KF,
                width: FF.width,
                height: FF.height
              };
              if (!IF.some((FF => JF(cF, FF)))) {
                IF.push(cF);
                break
              }
            } if (IF.length > 0) {
          console.log(`AD ${(0,AF.d)(FF)}: Attempting to show msn units: `, IF);
          const cF = IF.map((FF => `${FF.placement}:${FF.width}x${FF.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, AF.d)(FF),
            renderPromise: window.$msstart.showDisplayAdsAsync(cF).then((() => {
              console.log(`AD ${(0,AF.d)(FF)}: Successfully request msn banner ad`)
            })).catch((cF => {
              console.log(`AD ${(0,AF.d)(FF)}: Error while requesting msn banner ad`, cF)
            }))
          }
        } else console.warn(`AD ${(0,AF.d)(FF)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(FF) {
        null !== this.currentlyShowingBannerPlacement && (0, AF.d)(FF) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,AF.d)(FF)}: Attempting to clear msn banner ads for banner`, FF), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (FF) {
          console.log("AD: Error while clearing all msn banner ads", FF)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(FF, cF, IF) {
        const KF = cF => {
          console.error(`AD: Error while playing MSN ${FF} ad: `, cF), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), IF()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${FF} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const IF = async () => {
            try {
              const IF = await window.$msstart.loadAdsAsync("rewarded" === FF),
                KF = await window.$msstart.showAdsAsync(IF.instanceId);
              this.clearAllBannerAds(), await KF.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${FF} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), cF()
            } catch (IF) {
              KF(IF)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), IF()
        } else KF(`AD: Can't play MSN ${FF} ad because sdk is not loaded`)
      }
    }

    function BF(FF) {
      let cF, IF;
      switch (FF.placement) {
        case "top":
          cF = (window.innerWidth - FF.width) / 2, IF = kF;
          break;
        case "right":
          cF = window.innerWidth - FF.width - kF, IF = window.innerHeight / 2 - FF.height / 2 - 10;
          break;
        case "left":
          cF = kF, IF = window.innerHeight / 2 - FF.height / 2 - 10
      }
      return {
        x1: cF,
        y1: IF,
        x2: cF + FF.width,
        y2: IF + FF.height
      }
    }

    function JF(FF, cF) {
      const IF = BF(FF),
        KF = BF(cF);
      return !(IF.x2 <= KF.x1 || KF.x2 <= IF.x1 || IF.y2 <= KF.y1 || KF.y2 <= IF.y1)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);