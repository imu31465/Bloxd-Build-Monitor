export const id = 173;
export const ids = [173];
export const modules = {
  8751: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      BloxdMsnAccountSdk: () => Fb,
      MsnSdkAdaptor: () => Tb
    });
    var Yb = Qb(1669),
      Vb = Qb(1452),
      Hb = Qb(5567),
      Sb = Qb(745),
      rb = Qb(2161);
    const fb = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let mb = null;

    function Ab() {
      return mb ??= async function() {
        await (0, Vb.b)(fb, {}, !1);
        for (let bb = 0; bb < 50 && !window.$msstart; bb++) await (0, Sb.S)(100)
      }(), mb
    }
    class Fb {
      constructor() {}
      static async setup() {
        if (null !== (0, rb.b)()) return new Fb;
        try {
          await Promise.race([Ab(), (0, Sb.S)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (bb) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", bb), null
        }
        return window.$msstart ? new Fb : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const bb = (0, rb.b)();
        if (null !== bb) return bb;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Sb.S)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Lb) {
          return "USER_NOT_CONSENTED" !== (null === Lb || void 0 === Lb ? void 0 : Lb.code) && console.error("Failed to get the signed-in MSN Play player:", Lb), null
        }
      }
      async signIn() {
        var bb;
        return null !== (bb = (0, rb.b)()) && void 0 !== bb ? bb : await window.$msstart.signInAsync()
      }
    }
    const wb = 20,
      Xb = {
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
      Gb = {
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
    class Tb extends Yb.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Ab(), new Tb
      }
      playVideoAd(bb, Lb) {
        this.playVideoOrRewarded("video", bb, bb)
      }
      playRewarded(bb, Lb) {
        this.playVideoOrRewarded("rewarded", bb, Lb)
      }
      canShowBloxdAd(bb) {
        for (const Lb in Gb)
          if (bb.adId in Gb[Lb]) return !1;
        return !0
      }
      async renderBanner(bb) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Hb.c)(bb)}: msn placement is already showing so not requesting`);
        const Lb = Gb[bb.adType][bb.adId];
        if ((0, Sb.I)(Lb)) return void console.warn(`AD ${(0,Hb.c)(bb)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Qb = [];
        for (const Yb of Lb)
          for (const bb of Xb[Yb])
            if (bb.width <= window.innerWidth - 40 && bb.height <= window.innerHeight - 40) {
              const Lb = {
                placement: Yb,
                width: bb.width,
                height: bb.height
              };
              if (!Qb.some((bb => ib(Lb, bb)))) {
                Qb.push(Lb);
                break
              }
            } if (Qb.length > 0) {
          console.log(`AD ${(0,Hb.c)(bb)}: Attempting to show msn units: `, Qb);
          const Lb = Qb.map((bb => `${bb.placement}:${bb.width}x${bb.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Hb.c)(bb),
            renderPromise: window.$msstart.showDisplayAdsAsync(Lb).then((() => {
              console.log(`AD ${(0,Hb.c)(bb)}: Successfully request msn banner ad`)
            })).catch((Lb => {
              console.log(`AD ${(0,Hb.c)(bb)}: Error while requesting msn banner ad`, Lb)
            }))
          }
        } else console.warn(`AD ${(0,Hb.c)(bb)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(bb) {
        null !== this.currentlyShowingBannerPlacement && (0, Hb.c)(bb) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Hb.c)(bb)}: Attempting to clear msn banner ads for banner`, bb), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (bb) {
          console.log("AD: Error while clearing all msn banner ads", bb)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(bb, Lb, Qb) {
        const Yb = Lb => {
          console.error(`AD: Error while playing MSN ${bb} ad: `, Lb), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Qb()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${bb} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Qb = async () => {
            try {
              const Qb = await window.$msstart.loadAdsAsync("rewarded" === bb),
                Yb = await window.$msstart.showAdsAsync(Qb.instanceId);
              this.clearAllBannerAds(), await Yb.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${bb} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Lb()
            } catch (Qb) {
              Yb(Qb)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Qb()
        } else Yb(`AD: Can't play MSN ${bb} ad because sdk is not loaded`)
      }
    }

    function kb(bb) {
      let Lb, Qb;
      switch (bb.placement) {
        case "top":
          Lb = (window.innerWidth - bb.width) / 2, Qb = wb;
          break;
        case "right":
          Lb = window.innerWidth - bb.width - wb, Qb = window.innerHeight / 2 - bb.height / 2 - 10;
          break;
        case "left":
          Lb = wb, Qb = window.innerHeight / 2 - bb.height / 2 - 10
      }
      return {
        x1: Lb,
        y1: Qb,
        x2: Lb + bb.width,
        y2: Qb + bb.height
      }
    }

    function ib(bb, Lb) {
      const Qb = kb(bb),
        Yb = kb(Lb);
      return !(Qb.x2 <= Yb.x1 || Yb.x2 <= Qb.x1 || Qb.y2 <= Yb.y1 || Yb.y2 <= Qb.y1)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);