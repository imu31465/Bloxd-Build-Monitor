export const id = 173;
export const ids = [173];
export const modules = {
  9084: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      BloxdMsnAccountSdk: () => mt,
      MsnSdkAdaptor: () => ft
    });
    var Lt = ht(1608),
      Rt = ht(1398),
      At = ht(5899),
      bt = ht(723),
      Ut = ht(2149);
    const Gt = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let et = null;

    function kt() {
      return et ??= async function() {
        await (0, Rt.b)(Gt, {}, !1);
        for (let tt = 0; tt < 50 && !window.$msstart; tt++) await (0, bt.R)(100)
      }(), et
    }
    class mt {
      constructor() {}
      static async setup() {
        if (null !== (0, Ut.b)()) return new mt;
        try {
          await Promise.race([kt(), (0, bt.R)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (tt) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", tt), null
        }
        return window.$msstart ? new mt : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const tt = (0, Ut.b)();
        if (null !== tt) return tt;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, bt.R)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (pt) {
          return "USER_NOT_CONSENTED" !== (null === pt || void 0 === pt ? void 0 : pt.code) && console.error("Failed to get the signed-in MSN Play player:", pt), null
        }
      }
      async signIn() {
        var tt;
        return null !== (tt = (0, Ut.b)()) && void 0 !== tt ? tt : await window.$msstart.signInAsync()
      }
    }
    const Tt = 20,
      Ot = {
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
      rt = {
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
    class ft extends Lt.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await kt(), new ft
      }
      playVideoAd(tt, pt) {
        this.playVideoOrRewarded("video", tt, tt)
      }
      playRewarded(tt, pt) {
        this.playVideoOrRewarded("rewarded", tt, pt)
      }
      canShowBloxdAd(tt) {
        for (const pt in rt)
          if (tt.adId in rt[pt]) return !1;
        return !0
      }
      async renderBanner(tt) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,At.e)(tt)}: msn placement is already showing so not requesting`);
        const pt = rt[tt.adType][tt.adId];
        if ((0, bt.I)(pt)) return void console.warn(`AD ${(0,At.e)(tt)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const ht = [];
        for (const Lt of pt)
          for (const tt of Ot[Lt])
            if (tt.width <= window.innerWidth - 40 && tt.height <= window.innerHeight - 40) {
              const pt = {
                placement: Lt,
                width: tt.width,
                height: tt.height
              };
              if (!ht.some((tt => it(pt, tt)))) {
                ht.push(pt);
                break
              }
            } if (ht.length > 0) {
          console.log(`AD ${(0,At.e)(tt)}: Attempting to show msn units: `, ht);
          const pt = ht.map((tt => `${tt.placement}:${tt.width}x${tt.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, At.e)(tt),
            renderPromise: window.$msstart.showDisplayAdsAsync(pt).then((() => {
              console.log(`AD ${(0,At.e)(tt)}: Successfully request msn banner ad`)
            })).catch((pt => {
              console.log(`AD ${(0,At.e)(tt)}: Error while requesting msn banner ad`, pt)
            }))
          }
        } else console.warn(`AD ${(0,At.e)(tt)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(tt) {
        null !== this.currentlyShowingBannerPlacement && (0, At.e)(tt) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,At.e)(tt)}: Attempting to clear msn banner ads for banner`, tt), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (tt) {
          console.log("AD: Error while clearing all msn banner ads", tt)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(tt, pt, ht) {
        const Lt = pt => {
          console.error(`AD: Error while playing MSN ${tt} ad: `, pt), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ht()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const ht = async () => {
            try {
              const ht = await window.$msstart.loadAdsAsync("rewarded" === tt),
                Lt = await window.$msstart.showAdsAsync(ht.instanceId);
              this.clearAllBannerAds(), await Lt.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), pt()
            } catch (ht) {
              Lt(ht)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), ht()
        } else Lt(`AD: Can't play MSN ${tt} ad because sdk is not loaded`)
      }
    }

    function Kt(tt) {
      let pt, ht;
      switch (tt.placement) {
        case "top":
          pt = (window.innerWidth - tt.width) / 2, ht = Tt;
          break;
        case "right":
          pt = window.innerWidth - tt.width - Tt, ht = window.innerHeight / 2 - tt.height / 2 - 10;
          break;
        case "left":
          pt = Tt, ht = window.innerHeight / 2 - tt.height / 2 - 10
      }
      return {
        x1: pt,
        y1: ht,
        x2: pt + tt.width,
        y2: ht + tt.height
      }
    }

    function it(tt, pt) {
      const ht = Kt(tt),
        Lt = Kt(pt);
      return !(ht.x2 <= Lt.x1 || Lt.x2 <= ht.x1 || ht.y2 <= Lt.y1 || Lt.y2 <= ht.y1)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);