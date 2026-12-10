export const id = 173;
export const ids = [173];
export const modules = {
  8978: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      BloxdMsnAccountSdk: () => Us,
      MsnSdkAdaptor: () => ks
    });
    var us = Gs(1586),
      ns = Gs(1364),
      cs = Gs(5838),
      Es = Gs(701),
      Ks = Gs(2078);
    const bs = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let os = null;

    function Zs() {
      return os ??= async function() {
        await (0, ns.d)(bs, {}, !1);
        for (let ss = 0; ss < 50 && !window.$msstart; ss++) await (0, Es.R)(100)
      }(), os
    }
    class Us {
      constructor() {}
      static async setup() {
        if (null !== (0, Ks.c)()) return new Us;
        try {
          await Promise.race([Zs(), (0, Es.R)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ss) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ss), null
        }
        return window.$msstart ? new Us : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ss = (0, Ks.c)();
        if (null !== ss) return ss;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Es.R)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (ws) {
          return "USER_NOT_CONSENTED" !== (null === ws || void 0 === ws ? void 0 : ws.code) && console.error("Failed to get the signed-in MSN Play player:", ws), null
        }
      }
      async signIn() {
        var ss;
        return null !== (ss = (0, Ks.c)()) && void 0 !== ss ? ss : await window.$msstart.signInAsync()
      }
    }
    const Ps = 20,
      xs = {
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
      qs = {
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
    class ks extends us.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Zs(), new ks
      }
      playVideoAd(ss, ws) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, ws) {
        this.playVideoOrRewarded("rewarded", ss, ws)
      }
      canShowBloxdAd(ss) {
        for (const ws in qs)
          if (ss.adId in qs[ws]) return !1;
        return !0
      }
      async renderBanner(ss) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,cs.d)(ss)}: msn placement is already showing so not requesting`);
        const ws = qs[ss.adType][ss.adId];
        if ((0, Es.H)(ws)) return void console.warn(`AD ${(0,cs.d)(ss)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Gs = [];
        for (const us of ws)
          for (const ss of xs[us])
            if (ss.width <= window.innerWidth - 40 && ss.height <= window.innerHeight - 40) {
              const ws = {
                placement: us,
                width: ss.width,
                height: ss.height
              };
              if (!Gs.some((ss => Ms(ws, ss)))) {
                Gs.push(ws);
                break
              }
            } if (Gs.length > 0) {
          console.log(`AD ${(0,cs.d)(ss)}: Attempting to show msn units: `, Gs);
          const ws = Gs.map((ss => `${ss.placement}:${ss.width}x${ss.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, cs.d)(ss),
            renderPromise: window.$msstart.showDisplayAdsAsync(ws).then((() => {
              console.log(`AD ${(0,cs.d)(ss)}: Successfully request msn banner ad`)
            })).catch((ws => {
              console.log(`AD ${(0,cs.d)(ss)}: Error while requesting msn banner ad`, ws)
            }))
          }
        } else console.warn(`AD ${(0,cs.d)(ss)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ss) {
        null !== this.currentlyShowingBannerPlacement && (0, cs.d)(ss) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,cs.d)(ss)}: Attempting to clear msn banner ads for banner`, ss), await this.clearAllBannerAds())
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
      playVideoOrRewarded(ss, ws, Gs) {
        const us = ws => {
          console.error(`AD: Error while playing MSN ${ss} ad: `, ws), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Gs()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Gs = async () => {
            try {
              const Gs = await window.$msstart.loadAdsAsync("rewarded" === ss),
                us = await window.$msstart.showAdsAsync(Gs.instanceId);
              this.clearAllBannerAds(), await us.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ws()
            } catch (Gs) {
              us(Gs)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Gs()
        } else us(`AD: Can't play MSN ${ss} ad because sdk is not loaded`)
      }
    }

    function Qs(ss) {
      let ws, Gs;
      switch (ss.placement) {
        case "top":
          ws = (window.innerWidth - ss.width) / 2, Gs = Ps;
          break;
        case "right":
          ws = window.innerWidth - ss.width - Ps, Gs = window.innerHeight / 2 - ss.height / 2 - 10;
          break;
        case "left":
          ws = Ps, Gs = window.innerHeight / 2 - ss.height / 2 - 10
      }
      return {
        x1: ws,
        y1: Gs,
        x2: ws + ss.width,
        y2: Gs + ss.height
      }
    }

    function Ms(ss, ws) {
      const Gs = Qs(ss),
        us = Qs(ws);
      return !(Gs.x2 <= us.x1 || us.x2 <= Gs.x1 || Gs.y2 <= us.y1 || us.y2 <= Gs.y1)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);