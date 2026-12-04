export const id = 168;
export const ids = [168];
export const modules = {
  8498: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      BloxdMsnAccountSdk: () => Ns,
      MsnSdkAdaptor: () => Vs
    });
    var fs = xs(1613),
      Bs = xs(1403),
      Gs = xs(5372),
      Ys = xs(744),
      Xs = xs(2087);
    const rs = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Es = null;

    function qs() {
      return Es ??= async function() {
        await (0, Bs.d)(rs, {}, !1);
        for (let ss = 0; ss < 50 && !window.$msstart; ss++) await (0, Ys.Z)(100)
      }(), Es
    }
    class Ns {
      constructor() {}
      static async setup() {
        if (null !== (0, Xs.c)()) return new Ns;
        try {
          await Promise.race([qs(), (0, Ys.Z)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ss) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ss), null
        }
        return window.$msstart ? new Ns : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ss = (0, Xs.c)();
        if (null !== ss) return ss;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Ys.Z)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (ds) {
          return "USER_NOT_CONSENTED" !== (null === ds || void 0 === ds ? void 0 : ds.code) && console.error("Failed to get the signed-in MSN Play player:", ds), null
        }
      }
      async signIn() {
        var ss;
        return null !== (ss = (0, Xs.c)()) && void 0 !== ss ? ss : await window.$msstart.signInAsync()
      }
    }
    const Ks = 20,
      ws = {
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
      Ls = {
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
    class Vs extends fs.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await qs(), new Vs
      }
      playVideoAd(ss, ds) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, ds) {
        this.playVideoOrRewarded("rewarded", ss, ds)
      }
      canShowBloxdAd(ss) {
        for (const ds in Ls)
          if (ss.adId in Ls[ds]) return !1;
        return !0
      }
      async renderBanner(ss) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Gs.e)(ss)}: msn placement is already showing so not requesting`);
        const ds = Ls[ss.adType][ss.adId];
        if ((0, Ys.P)(ds)) return void console.warn(`AD ${(0,Gs.e)(ss)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const xs = [];
        for (const fs of ds)
          for (const ss of ws[fs])
            if (ss.width <= window.innerWidth - 40 && ss.height <= window.innerHeight - 40) {
              const ds = {
                placement: fs,
                width: ss.width,
                height: ss.height
              };
              if (!xs.some((ss => is(ds, ss)))) {
                xs.push(ds);
                break
              }
            } if (xs.length > 0) {
          console.log(`AD ${(0,Gs.e)(ss)}: Attempting to show msn units: `, xs);
          const ds = xs.map((ss => `${ss.placement}:${ss.width}x${ss.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Gs.e)(ss),
            renderPromise: window.$msstart.showDisplayAdsAsync(ds).then((() => {
              console.log(`AD ${(0,Gs.e)(ss)}: Successfully request msn banner ad`)
            })).catch((ds => {
              console.log(`AD ${(0,Gs.e)(ss)}: Error while requesting msn banner ad`, ds)
            }))
          }
        } else console.warn(`AD ${(0,Gs.e)(ss)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ss) {
        null !== this.currentlyShowingBannerPlacement && (0, Gs.e)(ss) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Gs.e)(ss)}: Attempting to clear msn banner ads for banner`, ss), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (ss) {
          console.log("AD: Error while clearing all msn banner ads", ss)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(ss, ds, xs) {
        const fs = ds => {
          console.error(`AD: Error while playing MSN ${ss} ad: `, ds), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), xs()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const xs = async () => {
            try {
              const xs = await window.$msstart.loadAdsAsync("rewarded" === ss),
                fs = await window.$msstart.showAdsAsync(xs.instanceId);
              this.clearAllBannerAds(), await fs.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ds()
            } catch (xs) {
              fs(xs)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), xs()
        } else fs(`AD: Can't play MSN ${ss} ad because sdk is not loaded`)
      }
    }

    function Fs(ss) {
      let ds, xs;
      switch (ss.placement) {
        case "top":
          ds = (window.innerWidth - ss.width) / 2, xs = Ks;
          break;
        case "right":
          ds = window.innerWidth - ss.width - Ks, xs = window.innerHeight / 2 - ss.height / 2 - 10;
          break;
        case "left":
          ds = Ks, xs = window.innerHeight / 2 - ss.height / 2 - 10
      }
      return {
        x1: ds,
        y1: xs,
        x2: ds + ss.width,
        y2: xs + ss.height
      }
    }

    function is(ss, ds) {
      const xs = Fs(ss),
        fs = Fs(ds);
      return !(xs.x2 <= fs.x1 || fs.x2 <= xs.x1 || xs.y2 <= fs.y1 || fs.y2 <= xs.y1)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);