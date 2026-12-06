export const id = 168;
export const ids = [168];
export const modules = {
  8655: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      BloxdMsnAccountSdk: () => xs,
      MsnSdkAdaptor: () => Hs
    });
    var ks = ts(1614),
      os = ts(1407),
      Es = ts(5424),
      Ps = ts(707),
      Os = ts(2070);
    const zs = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let hs = null;

    function ps() {
      return hs ??= async function() {
        await (0, os.d)(zs, {}, !1);
        for (let ss = 0; ss < 50 && !window.$msstart; ss++) await (0, Ps.S)(100)
      }(), hs
    }
    class xs {
      constructor() {}
      static async setup() {
        if (null !== (0, Os.d)()) return new xs;
        try {
          await Promise.race([ps(), (0, Ps.S)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ss) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ss), null
        }
        return window.$msstart ? new xs : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ss = (0, Os.d)();
        if (null !== ss) return ss;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Ps.S)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Cs) {
          return "USER_NOT_CONSENTED" !== (null === Cs || void 0 === Cs ? void 0 : Cs.code) && console.error("Failed to get the signed-in MSN Play player:", Cs), null
        }
      }
      async signIn() {
        var ss;
        return null !== (ss = (0, Os.d)()) && void 0 !== ss ? ss : await window.$msstart.signInAsync()
      }
    }
    const Ds = 20,
      qs = {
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
      fs = {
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
    class Hs extends ks.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await ps(), new Hs
      }
      playVideoAd(ss, Cs) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, Cs) {
        this.playVideoOrRewarded("rewarded", ss, Cs)
      }
      canShowBloxdAd(ss) {
        for (const Cs in fs)
          if (ss.adId in fs[Cs]) return !1;
        return !0
      }
      async renderBanner(ss) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Es.b)(ss)}: msn placement is already showing so not requesting`);
        const Cs = fs[ss.adType][ss.adId];
        if ((0, Ps.N)(Cs)) return void console.warn(`AD ${(0,Es.b)(ss)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const ts = [];
        for (const ks of Cs)
          for (const ss of qs[ks])
            if (ss.width <= window.innerWidth - 40 && ss.height <= window.innerHeight - 40) {
              const Cs = {
                placement: ks,
                width: ss.width,
                height: ss.height
              };
              if (!ts.some((ss => Ms(Cs, ss)))) {
                ts.push(Cs);
                break
              }
            } if (ts.length > 0) {
          console.log(`AD ${(0,Es.b)(ss)}: Attempting to show msn units: `, ts);
          const Cs = ts.map((ss => `${ss.placement}:${ss.width}x${ss.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Es.b)(ss),
            renderPromise: window.$msstart.showDisplayAdsAsync(Cs).then((() => {
              console.log(`AD ${(0,Es.b)(ss)}: Successfully request msn banner ad`)
            })).catch((Cs => {
              console.log(`AD ${(0,Es.b)(ss)}: Error while requesting msn banner ad`, Cs)
            }))
          }
        } else console.warn(`AD ${(0,Es.b)(ss)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ss) {
        null !== this.currentlyShowingBannerPlacement && (0, Es.b)(ss) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Es.b)(ss)}: Attempting to clear msn banner ads for banner`, ss), await this.clearAllBannerAds())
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
      playVideoOrRewarded(ss, Cs, ts) {
        const ks = Cs => {
          console.error(`AD: Error while playing MSN ${ss} ad: `, Cs), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ts()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const ts = async () => {
            try {
              const ts = await window.$msstart.loadAdsAsync("rewarded" === ss),
                ks = await window.$msstart.showAdsAsync(ts.instanceId);
              this.clearAllBannerAds(), await ks.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Cs()
            } catch (ts) {
              ks(ts)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), ts()
        } else ks(`AD: Can't play MSN ${ss} ad because sdk is not loaded`)
      }
    }

    function Ts(ss) {
      let Cs, ts;
      switch (ss.placement) {
        case "top":
          Cs = (window.innerWidth - ss.width) / 2, ts = Ds;
          break;
        case "right":
          Cs = window.innerWidth - ss.width - Ds, ts = window.innerHeight / 2 - ss.height / 2 - 10;
          break;
        case "left":
          Cs = Ds, ts = window.innerHeight / 2 - ss.height / 2 - 10
      }
      return {
        x1: Cs,
        y1: ts,
        x2: Cs + ss.width,
        y2: ts + ss.height
      }
    }

    function Ms(ss, Cs) {
      const ts = Ts(ss),
        ks = Ts(Cs);
      return !(ts.x2 <= ks.x1 || ks.x2 <= ts.x1 || ts.y2 <= ks.y1 || ks.y2 <= ts.y1)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);