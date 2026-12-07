export const id = 173;
export const ids = [173];
export const modules = {
  8791: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      BloxdMsnAccountSdk: () => sx,
      MsnSdkAdaptor: () => lx
    });
    var Zx = gx(1622),
      Px = gx(1412),
      Ux = gx(5568),
      bx = gx(757),
      Fx = gx(2135);
    const fx = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let zx = null;

    function kx() {
      return zx ??= async function() {
        await (0, Px.b)(fx, {}, !1);
        for (let xx = 0; xx < 50 && !window.$msstart; xx++) await (0, bx.Z)(100)
      }(), zx
    }
    class sx {
      constructor() {}
      static async setup() {
        if (null !== (0, Fx.e)()) return new sx;
        try {
          await Promise.race([kx(), (0, bx.Z)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (xx) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", xx), null
        }
        return window.$msstart ? new sx : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const xx = (0, Fx.e)();
        if (null !== xx) return xx;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, bx.Z)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (px) {
          return "USER_NOT_CONSENTED" !== (null === px || void 0 === px ? void 0 : px.code) && console.error("Failed to get the signed-in MSN Play player:", px), null
        }
      }
      async signIn() {
        var xx;
        return null !== (xx = (0, Fx.e)()) && void 0 !== xx ? xx : await window.$msstart.signInAsync()
      }
    }
    const ax = 20,
      wx = {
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
      Nx = {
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
    class lx extends Zx.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await kx(), new lx
      }
      playVideoAd(xx, px) {
        this.playVideoOrRewarded("video", xx, xx)
      }
      playRewarded(xx, px) {
        this.playVideoOrRewarded("rewarded", xx, px)
      }
      canShowBloxdAd(xx) {
        for (const px in Nx)
          if (xx.adId in Nx[px]) return !1;
        return !0
      }
      async renderBanner(xx) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Ux.b)(xx)}: msn placement is already showing so not requesting`);
        const px = Nx[xx.adType][xx.adId];
        if ((0, bx.P)(px)) return void console.warn(`AD ${(0,Ux.b)(xx)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const gx = [];
        for (const Zx of px)
          for (const xx of wx[Zx])
            if (xx.width <= window.innerWidth - 40 && xx.height <= window.innerHeight - 40) {
              const px = {
                placement: Zx,
                width: xx.width,
                height: xx.height
              };
              if (!gx.some((xx => cx(px, xx)))) {
                gx.push(px);
                break
              }
            } if (gx.length > 0) {
          console.log(`AD ${(0,Ux.b)(xx)}: Attempting to show msn units: `, gx);
          const px = gx.map((xx => `${xx.placement}:${xx.width}x${xx.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Ux.b)(xx),
            renderPromise: window.$msstart.showDisplayAdsAsync(px).then((() => {
              console.log(`AD ${(0,Ux.b)(xx)}: Successfully request msn banner ad`)
            })).catch((px => {
              console.log(`AD ${(0,Ux.b)(xx)}: Error while requesting msn banner ad`, px)
            }))
          }
        } else console.warn(`AD ${(0,Ux.b)(xx)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(xx) {
        null !== this.currentlyShowingBannerPlacement && (0, Ux.b)(xx) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Ux.b)(xx)}: Attempting to clear msn banner ads for banner`, xx), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (xx) {
          console.log("AD: Error while clearing all msn banner ads", xx)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(xx, px, gx) {
        const Zx = px => {
          console.error(`AD: Error while playing MSN ${xx} ad: `, px), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), gx()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${xx} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const gx = async () => {
            try {
              const gx = await window.$msstart.loadAdsAsync("rewarded" === xx),
                Zx = await window.$msstart.showAdsAsync(gx.instanceId);
              this.clearAllBannerAds(), await Zx.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${xx} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), px()
            } catch (gx) {
              Zx(gx)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), gx()
        } else Zx(`AD: Can't play MSN ${xx} ad because sdk is not loaded`)
      }
    }

    function Ix(xx) {
      let px, gx;
      switch (xx.placement) {
        case "top":
          px = (window.innerWidth - xx.width) / 2, gx = ax;
          break;
        case "right":
          px = window.innerWidth - xx.width - ax, gx = window.innerHeight / 2 - xx.height / 2 - 10;
          break;
        case "left":
          px = ax, gx = window.innerHeight / 2 - xx.height / 2 - 10
      }
      return {
        x1: px,
        y1: gx,
        x2: px + xx.width,
        y2: gx + xx.height
      }
    }

    function cx(xx, px) {
      const gx = Ix(xx),
        Zx = Ix(px);
      return !(gx.x2 <= Zx.x1 || Zx.x2 <= gx.x1 || gx.y2 <= Zx.y1 || Zx.y2 <= gx.y1)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);