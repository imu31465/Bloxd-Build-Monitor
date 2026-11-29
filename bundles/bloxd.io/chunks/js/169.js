export const id = 169;
export const ids = [169];
export const modules = {
  7700: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      BloxdMsnAccountSdk: () => dX,
      MsnSdkAdaptor: () => NX
    });
    var fX = CX(1451),
      aX = CX(1262),
      nX = CX(4724),
      AX = CX(685),
      oX = CX(1904);
    const iX = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let LX = null;

    function cX() {
      return LX ??= async function() {
        await (0, aX.c)(iX, {}, !1);
        for (let XX = 0; XX < 50 && !window.$msstart; XX++) await (0, AX.L)(100)
      }(), LX
    }
    class dX {
      constructor() {}
      static async setup() {
        if (null !== (0, oX.c)()) return new dX;
        try {
          await Promise.race([cX(), (0, AX.L)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (XX) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", XX), null
        }
        return window.$msstart ? new dX : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const XX = (0, oX.c)();
        if (null !== XX) return XX;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, AX.L)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (RX) {
          return "USER_NOT_CONSENTED" !== (null === RX || void 0 === RX ? void 0 : RX.code) && console.error("Failed to get the signed-in MSN Play player:", RX), null
        }
      }
      async signIn() {
        var XX;
        return null !== (XX = (0, oX.c)()) && void 0 !== XX ? XX : await window.$msstart.signInAsync()
      }
    }
    const hX = 20,
      PX = {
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
      GX = {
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
    class NX extends fX.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await cX(), new NX
      }
      playVideoAd(XX, RX) {
        this.playVideoOrRewarded("video", XX, XX)
      }
      playRewarded(XX, RX) {
        this.playVideoOrRewarded("rewarded", XX, RX)
      }
      canShowBloxdAd(XX) {
        for (const RX in GX)
          if (XX.adId in GX[RX]) return !1;
        return !0
      }
      async renderBanner(XX) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,nX.e)(XX)}: msn placement is already showing so not requesting`);
        const RX = GX[XX.adType][XX.adId];
        if ((0, AX.E)(RX)) return void console.warn(`AD ${(0,nX.e)(XX)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const CX = [];
        for (const fX of RX)
          for (const XX of PX[fX])
            if (XX.width <= window.innerWidth - 40 && XX.height <= window.innerHeight - 40) {
              const RX = {
                placement: fX,
                width: XX.width,
                height: XX.height
              };
              if (!CX.some((XX => bX(RX, XX)))) {
                CX.push(RX);
                break
              }
            } if (CX.length > 0) {
          console.log(`AD ${(0,nX.e)(XX)}: Attempting to show msn units: `, CX);
          const RX = CX.map((XX => `${XX.placement}:${XX.width}x${XX.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, nX.e)(XX),
            renderPromise: window.$msstart.showDisplayAdsAsync(RX).then((() => {
              console.log(`AD ${(0,nX.e)(XX)}: Successfully request msn banner ad`)
            })).catch((RX => {
              console.log(`AD ${(0,nX.e)(XX)}: Error while requesting msn banner ad`, RX)
            }))
          }
        } else console.warn(`AD ${(0,nX.e)(XX)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(XX) {
        null !== this.currentlyShowingBannerPlacement && (0, nX.e)(XX) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,nX.e)(XX)}: Attempting to clear msn banner ads for banner`, XX), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (XX) {
          console.log("AD: Error while clearing all msn banner ads", XX)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(XX, RX, CX) {
        const fX = RX => {
          console.error(`AD: Error while playing MSN ${XX} ad: `, RX), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), CX()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${XX} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const CX = async () => {
            try {
              const CX = await window.$msstart.loadAdsAsync("rewarded" === XX),
                fX = await window.$msstart.showAdsAsync(CX.instanceId);
              this.clearAllBannerAds(), await fX.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${XX} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), RX()
            } catch (CX) {
              fX(CX)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), CX()
        } else fX(`AD: Can't play MSN ${XX} ad because sdk is not loaded`)
      }
    }

    function eX(XX) {
      let RX, CX;
      switch (XX.placement) {
        case "top":
          RX = (window.innerWidth - XX.width) / 2, CX = hX;
          break;
        case "right":
          RX = window.innerWidth - XX.width - hX, CX = window.innerHeight / 2 - XX.height / 2 - 10;
          break;
        case "left":
          RX = hX, CX = window.innerHeight / 2 - XX.height / 2 - 10
      }
      return {
        x1: RX,
        y1: CX,
        x2: RX + XX.width,
        y2: CX + XX.height
      }
    }

    function bX(XX, RX) {
      const CX = eX(XX),
        fX = eX(RX);
      return !(CX.x2 <= fX.x1 || fX.x2 <= CX.x1 || CX.y2 <= fX.y1 || fX.y2 <= CX.y1)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);