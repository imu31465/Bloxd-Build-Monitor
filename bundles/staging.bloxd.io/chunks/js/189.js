export const id = 189;
export const ids = [189];
export const modules = {
  9173: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      BloxdMsnAccountSdk: () => px,
      MsnSdkAdaptor: () => jx
    });
    var Kx = Hx(1639),
      rx = Hx(1369),
      vx = Hx(5969),
      Bx = Hx(735),
      ox = Hx(2167);
    const fx = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let cx = null;

    function Tx() {
      return cx ??= async function() {
        await (0, rx.d)(fx, {}, !1);
        for (let xx = 0; xx < 50 && !window.$msstart; xx++) await (0, Bx.J)(100)
      }(), cx
    }
    class px {
      constructor() {}
      static async setup() {
        if (null !== (0, ox.b)()) return new px;
        try {
          await Promise.race([Tx(), (0, Bx.J)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (xx) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", xx), null
        }
        return window.$msstart ? new px : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const xx = (0, ox.b)();
        if (null !== xx) return xx;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Bx.J)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Ex) {
          return "USER_NOT_CONSENTED" !== (null === Ex || void 0 === Ex ? void 0 : Ex.code) && console.error("Failed to get the signed-in MSN Play player:", Ex), null
        }
      }
      async signIn() {
        var xx;
        return null !== (xx = (0, ox.b)()) && void 0 !== xx ? xx : await window.$msstart.signInAsync()
      }
    }
    const hx = 20,
      Px = {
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
      Zx = {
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
    class jx extends Kx.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Tx(), new jx
      }
      playVideoAd(xx, Ex) {
        this.playVideoOrRewarded("video", xx, xx)
      }
      playRewarded(xx, Ex) {
        this.playVideoOrRewarded("rewarded", xx, Ex)
      }
      canShowBloxdAd(xx) {
        for (const Ex in Zx)
          if (xx.adId in Zx[Ex]) return !1;
        return !0
      }
      async renderBanner(xx) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,vx.c)(xx)}: msn placement is already showing so not requesting`);
        const Ex = Zx[xx.adType][xx.adId];
        if ((0, Bx.F)(Ex)) return void console.warn(`AD ${(0,vx.c)(xx)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Hx = [];
        for (const Kx of Ex)
          for (const xx of Px[Kx])
            if (xx.width <= window.innerWidth - 40 && xx.height <= window.innerHeight - 40) {
              const Ex = {
                placement: Kx,
                width: xx.width,
                height: xx.height
              };
              if (!Hx.some((xx => Sx(Ex, xx)))) {
                Hx.push(Ex);
                break
              }
            } if (Hx.length > 0) {
          console.log(`AD ${(0,vx.c)(xx)}: Attempting to show msn units: `, Hx);
          const Ex = Hx.map((xx => `${xx.placement}:${xx.width}x${xx.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, vx.c)(xx),
            renderPromise: window.$msstart.showDisplayAdsAsync(Ex).then((() => {
              console.log(`AD ${(0,vx.c)(xx)}: Successfully request msn banner ad`)
            })).catch((Ex => {
              console.log(`AD ${(0,vx.c)(xx)}: Error while requesting msn banner ad`, Ex)
            }))
          }
        } else console.warn(`AD ${(0,vx.c)(xx)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(xx) {
        null !== this.currentlyShowingBannerPlacement && (0, vx.c)(xx) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,vx.c)(xx)}: Attempting to clear msn banner ads for banner`, xx), await this.clearAllBannerAds())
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
      playVideoOrRewarded(xx, Ex, Hx) {
        const Kx = Ex => {
          console.error(`AD: Error while playing MSN ${xx} ad: `, Ex), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Hx()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${xx} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Hx = async () => {
            try {
              const Hx = await window.$msstart.loadAdsAsync("rewarded" === xx),
                Kx = await window.$msstart.showAdsAsync(Hx.instanceId);
              this.clearAllBannerAds(), await Kx.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${xx} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Ex()
            } catch (Hx) {
              Kx(Hx)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Hx()
        } else Kx(`AD: Can't play MSN ${xx} ad because sdk is not loaded`)
      }
    }

    function Yx(xx) {
      let Ex, Hx;
      switch (xx.placement) {
        case "top":
          Ex = (window.innerWidth - xx.width) / 2, Hx = hx;
          break;
        case "right":
          Ex = window.innerWidth - xx.width - hx, Hx = window.innerHeight / 2 - xx.height / 2 - 10;
          break;
        case "left":
          Ex = hx, Hx = window.innerHeight / 2 - xx.height / 2 - 10
      }
      return {
        x1: Ex,
        y1: Hx,
        x2: Ex + xx.width,
        y2: Hx + xx.height
      }
    }

    function Sx(xx, Ex) {
      const Hx = Yx(xx),
        Kx = Yx(Ex);
      return !(Hx.x2 <= Kx.x1 || Kx.x2 <= Hx.x1 || Hx.y2 <= Kx.y1 || Kx.y2 <= Hx.y1)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);