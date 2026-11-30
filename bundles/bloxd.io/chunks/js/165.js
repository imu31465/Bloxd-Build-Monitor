export const id = 165;
export const ids = [165];
export const modules = {
  7891: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      BloxdMsnAccountSdk: () => Hs,
      MsnSdkAdaptor: () => As
    });
    var Ts = fs(1459),
      ws = fs(1237),
      Ds = fs(5015),
      Ks = fs(641),
      ls = fs(1901);
    const Fs = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let vs = null;

    function Us() {
      return vs ??= async function() {
        await (0, ws.c)(Fs, {}, !1);
        for (let ss = 0; ss < 50 && !window.$msstart; ss++) await (0, Ks.U)(100)
      }(), vs
    }
    class Hs {
      constructor() {}
      static async setup() {
        if (null !== (0, ls.b)()) return new Hs;
        try {
          await Promise.race([Us(), (0, Ks.U)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ss) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ss), null
        }
        return window.$msstart ? new Hs : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ss = (0, ls.b)();
        if (null !== ss) return ss;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Ks.U)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Qs) {
          return "USER_NOT_CONSENTED" !== (null === Qs || void 0 === Qs ? void 0 : Qs.code) && console.error("Failed to get the signed-in MSN Play player:", Qs), null
        }
      }
      async signIn() {
        var ss;
        return null !== (ss = (0, ls.b)()) && void 0 !== ss ? ss : await window.$msstart.signInAsync()
      }
    }
    const as = 20,
      Bs = {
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
      Os = {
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
    class As extends Ts.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Us(), new As
      }
      playVideoAd(ss, Qs) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, Qs) {
        this.playVideoOrRewarded("rewarded", ss, Qs)
      }
      canShowBloxdAd(ss) {
        for (const Qs in Os)
          if (ss.adId in Os[Qs]) return !1;
        return !0
      }
      async renderBanner(ss) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Ds.c)(ss)}: msn placement is already showing so not requesting`);
        const Qs = Os[ss.adType][ss.adId];
        if ((0, Ks.O)(Qs)) return void console.warn(`AD ${(0,Ds.c)(ss)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const fs = [];
        for (const Ts of Qs)
          for (const ss of Bs[Ts])
            if (ss.width <= window.innerWidth - 40 && ss.height <= window.innerHeight - 40) {
              const Qs = {
                placement: Ts,
                width: ss.width,
                height: ss.height
              };
              if (!fs.some((ss => ys(Qs, ss)))) {
                fs.push(Qs);
                break
              }
            } if (fs.length > 0) {
          console.log(`AD ${(0,Ds.c)(ss)}: Attempting to show msn units: `, fs);
          const Qs = fs.map((ss => `${ss.placement}:${ss.width}x${ss.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Ds.c)(ss),
            renderPromise: window.$msstart.showDisplayAdsAsync(Qs).then((() => {
              console.log(`AD ${(0,Ds.c)(ss)}: Successfully request msn banner ad`)
            })).catch((Qs => {
              console.log(`AD ${(0,Ds.c)(ss)}: Error while requesting msn banner ad`, Qs)
            }))
          }
        } else console.warn(`AD ${(0,Ds.c)(ss)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ss) {
        null !== this.currentlyShowingBannerPlacement && (0, Ds.c)(ss) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Ds.c)(ss)}: Attempting to clear msn banner ads for banner`, ss), await this.clearAllBannerAds())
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
      playVideoOrRewarded(ss, Qs, fs) {
        const Ts = Qs => {
          console.error(`AD: Error while playing MSN ${ss} ad: `, Qs), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), fs()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const fs = async () => {
            try {
              const fs = await window.$msstart.loadAdsAsync("rewarded" === ss),
                Ts = await window.$msstart.showAdsAsync(fs.instanceId);
              this.clearAllBannerAds(), await Ts.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Qs()
            } catch (fs) {
              Ts(fs)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), fs()
        } else Ts(`AD: Can't play MSN ${ss} ad because sdk is not loaded`)
      }
    }

    function Ms(ss) {
      let Qs, fs;
      switch (ss.placement) {
        case "top":
          Qs = (window.innerWidth - ss.width) / 2, fs = as;
          break;
        case "right":
          Qs = window.innerWidth - ss.width - as, fs = window.innerHeight / 2 - ss.height / 2 - 10;
          break;
        case "left":
          Qs = as, fs = window.innerHeight / 2 - ss.height / 2 - 10
      }
      return {
        x1: Qs,
        y1: fs,
        x2: Qs + ss.width,
        y2: fs + ss.height
      }
    }

    function ys(ss, Qs) {
      const fs = Ms(ss),
        Ts = Ms(Qs);
      return !(fs.x2 <= Ts.x1 || Ts.x2 <= fs.x1 || fs.y2 <= Ts.y1 || Ts.y2 <= fs.y1)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);