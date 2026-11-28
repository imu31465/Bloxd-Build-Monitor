export const id = 169;
export const ids = [169];
export const modules = {
  7676: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      BloxdMsnAccountSdk: () => Vt,
      MsnSdkAdaptor: () => nt
    });
    var dt = bt(1399),
      qt = bt(1195),
      Kt = bt(4739),
      Wt = bt(645),
      Dt = bt(1864);
    const Qt = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Ct = null;

    function Jt() {
      return Ct ??= async function() {
        await (0, qt.c)(Qt, {}, !1);
        for (let tt = 0; tt < 50 && !window.$msstart; tt++) await (0, Wt.K)(100)
      }(), Ct
    }
    class Vt {
      constructor() {}
      static async setup() {
        if (null !== (0, Dt.e)()) return new Vt;
        try {
          await Promise.race([Jt(), (0, Wt.K)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (tt) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", tt), null
        }
        return window.$msstart ? new Vt : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const tt = (0, Dt.e)();
        if (null !== tt) return tt;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Wt.K)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (jt) {
          return "USER_NOT_CONSENTED" !== (null === jt || void 0 === jt ? void 0 : jt.code) && console.error("Failed to get the signed-in MSN Play player:", jt), null
        }
      }
      async signIn() {
        var tt;
        return null !== (tt = (0, Dt.e)()) && void 0 !== tt ? tt : await window.$msstart.signInAsync()
      }
    }
    const pt = 20,
      It = {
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
      Tt = {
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
    class nt extends dt.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Jt(), new nt
      }
      playVideoAd(tt, jt) {
        this.playVideoOrRewarded("video", tt, tt)
      }
      playRewarded(tt, jt) {
        this.playVideoOrRewarded("rewarded", tt, jt)
      }
      canShowBloxdAd(tt) {
        for (const jt in Tt)
          if (tt.adId in Tt[jt]) return !1;
        return !0
      }
      async renderBanner(tt) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Kt.c)(tt)}: msn placement is already showing so not requesting`);
        const jt = Tt[tt.adType][tt.adId];
        if ((0, Wt.C)(jt)) return void console.warn(`AD ${(0,Kt.c)(tt)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const bt = [];
        for (const dt of jt)
          for (const tt of It[dt])
            if (tt.width <= window.innerWidth - 40 && tt.height <= window.innerHeight - 40) {
              const jt = {
                placement: dt,
                width: tt.width,
                height: tt.height
              };
              if (!bt.some((tt => rt(jt, tt)))) {
                bt.push(jt);
                break
              }
            } if (bt.length > 0) {
          console.log(`AD ${(0,Kt.c)(tt)}: Attempting to show msn units: `, bt);
          const jt = bt.map((tt => `${tt.placement}:${tt.width}x${tt.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Kt.c)(tt),
            renderPromise: window.$msstart.showDisplayAdsAsync(jt).then((() => {
              console.log(`AD ${(0,Kt.c)(tt)}: Successfully request msn banner ad`)
            })).catch((jt => {
              console.log(`AD ${(0,Kt.c)(tt)}: Error while requesting msn banner ad`, jt)
            }))
          }
        } else console.warn(`AD ${(0,Kt.c)(tt)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(tt) {
        null !== this.currentlyShowingBannerPlacement && (0, Kt.c)(tt) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Kt.c)(tt)}: Attempting to clear msn banner ads for banner`, tt), await this.clearAllBannerAds())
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
      playVideoOrRewarded(tt, jt, bt) {
        const dt = jt => {
          console.error(`AD: Error while playing MSN ${tt} ad: `, jt), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), bt()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const bt = async () => {
            try {
              const bt = await window.$msstart.loadAdsAsync("rewarded" === tt),
                dt = await window.$msstart.showAdsAsync(bt.instanceId);
              this.clearAllBannerAds(), await dt.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${tt} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), jt()
            } catch (bt) {
              dt(bt)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), bt()
        } else dt(`AD: Can't play MSN ${tt} ad because sdk is not loaded`)
      }
    }

    function ot(tt) {
      let jt, bt;
      switch (tt.placement) {
        case "top":
          jt = (window.innerWidth - tt.width) / 2, bt = pt;
          break;
        case "right":
          jt = window.innerWidth - tt.width - pt, bt = window.innerHeight / 2 - tt.height / 2 - 10;
          break;
        case "left":
          jt = pt, bt = window.innerHeight / 2 - tt.height / 2 - 10
      }
      return {
        x1: jt,
        y1: bt,
        x2: jt + tt.width,
        y2: bt + tt.height
      }
    }

    function rt(tt, jt) {
      const bt = ot(tt),
        dt = ot(jt);
      return !(bt.x2 <= dt.x1 || dt.x2 <= bt.x1 || bt.y2 <= dt.y1 || dt.y2 <= bt.y1)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);