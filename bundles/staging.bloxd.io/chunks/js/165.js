export const id = 165;
export const ids = [165];
export const modules = {
  8044: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      BloxdMsnAccountSdk: () => ox,
      MsnSdkAdaptor: () => jx
    });
    var rx = Ox(1597),
      Kx = Ox(1342),
      hx = Ox(5056),
      cx = Ox(730),
      Jx = Ox(2062);
    const tx = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Sx = null;

    function Dx() {
      return Sx ??= async function() {
        await (0, Kx.e)(tx, {}, !1);
        for (let xx = 0; xx < 50 && !window.$msstart; xx++) await (0, cx.X)(100)
      }(), Sx
    }
    class ox {
      constructor() {}
      static async setup() {
        if (null !== (0, Jx.d)()) return new ox;
        try {
          await Promise.race([Dx(), (0, cx.X)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (xx) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", xx), null
        }
        return window.$msstart ? new ox : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const xx = (0, Jx.d)();
        if (null !== xx) return xx;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, cx.X)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Hx) {
          return "USER_NOT_CONSENTED" !== (null === Hx || void 0 === Hx ? void 0 : Hx.code) && console.error("Failed to get the signed-in MSN Play player:", Hx), null
        }
      }
      async signIn() {
        var xx;
        return null !== (xx = (0, Jx.d)()) && void 0 !== xx ? xx : await window.$msstart.signInAsync()
      }
    }
    const ix = 20,
      Xx = {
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
      Ix = {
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
    class jx extends rx.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Dx(), new jx
      }
      playVideoAd(xx, Hx) {
        this.playVideoOrRewarded("video", xx, xx)
      }
      playRewarded(xx, Hx) {
        this.playVideoOrRewarded("rewarded", xx, Hx)
      }
      canShowBloxdAd(xx) {
        for (const Hx in Ix)
          if (xx.adId in Ix[Hx]) return !1;
        return !0
      }
      async renderBanner(xx) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,hx.b)(xx)}: msn placement is already showing so not requesting`);
        const Hx = Ix[xx.adType][xx.adId];
        if ((0, cx.O)(Hx)) return void console.warn(`AD ${(0,hx.b)(xx)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Ox = [];
        for (const rx of Hx)
          for (const xx of Xx[rx])
            if (xx.width <= window.innerWidth - 40 && xx.height <= window.innerHeight - 40) {
              const Hx = {
                placement: rx,
                width: xx.width,
                height: xx.height
              };
              if (!Ox.some((xx => Ax(Hx, xx)))) {
                Ox.push(Hx);
                break
              }
            } if (Ox.length > 0) {
          console.log(`AD ${(0,hx.b)(xx)}: Attempting to show msn units: `, Ox);
          const Hx = Ox.map((xx => `${xx.placement}:${xx.width}x${xx.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, hx.b)(xx),
            renderPromise: window.$msstart.showDisplayAdsAsync(Hx).then((() => {
              console.log(`AD ${(0,hx.b)(xx)}: Successfully request msn banner ad`)
            })).catch((Hx => {
              console.log(`AD ${(0,hx.b)(xx)}: Error while requesting msn banner ad`, Hx)
            }))
          }
        } else console.warn(`AD ${(0,hx.b)(xx)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(xx) {
        null !== this.currentlyShowingBannerPlacement && (0, hx.b)(xx) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,hx.b)(xx)}: Attempting to clear msn banner ads for banner`, xx), await this.clearAllBannerAds())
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
      playVideoOrRewarded(xx, Hx, Ox) {
        const rx = Hx => {
          console.error(`AD: Error while playing MSN ${xx} ad: `, Hx), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Ox()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${xx} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Ox = async () => {
            try {
              const Ox = await window.$msstart.loadAdsAsync("rewarded" === xx),
                rx = await window.$msstart.showAdsAsync(Ox.instanceId);
              this.clearAllBannerAds(), await rx.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${xx} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Hx()
            } catch (Ox) {
              rx(Ox)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Ox()
        } else rx(`AD: Can't play MSN ${xx} ad because sdk is not loaded`)
      }
    }

    function Nx(xx) {
      let Hx, Ox;
      switch (xx.placement) {
        case "top":
          Hx = (window.innerWidth - xx.width) / 2, Ox = ix;
          break;
        case "right":
          Hx = window.innerWidth - xx.width - ix, Ox = window.innerHeight / 2 - xx.height / 2 - 10;
          break;
        case "left":
          Hx = ix, Ox = window.innerHeight / 2 - xx.height / 2 - 10
      }
      return {
        x1: Hx,
        y1: Ox,
        x2: Hx + xx.width,
        y2: Ox + xx.height
      }
    }

    function Ax(xx, Hx) {
      const Ox = Nx(xx),
        rx = Nx(Hx);
      return !(Ox.x2 <= rx.x1 || rx.x2 <= Ox.x1 || Ox.y2 <= rx.y1 || rx.y2 <= Ox.y1)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);