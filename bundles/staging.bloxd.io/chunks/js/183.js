export const id = 183;
export const ids = [183];
export const modules = {
  8884: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      BloxdMsnAccountSdk: () => Df,
      MsnSdkAdaptor: () => of
    });
    var bf = If(1626),
      ef = If(1351),
      Lf = If(5814),
      nf = If(730),
      Ef = If(2124);
    const af = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let df = null;

    function sf() {
      return df ??= async function() {
        await (0, ef.c)(af, {}, !1);
        for (let ff = 0; ff < 50 && !window.$msstart; ff++) await (0, nf.J)(100)
      }(), df
    }
    class Df {
      constructor() {}
      static async setup() {
        if (null !== (0, Ef.d)()) return new Df;
        try {
          await Promise.race([sf(), (0, nf.J)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ff) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ff), null
        }
        return window.$msstart ? new Df : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ff = (0, Ef.d)();
        if (null !== ff) return ff;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, nf.J)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (tf) {
          return "USER_NOT_CONSENTED" !== (null === tf || void 0 === tf ? void 0 : tf.code) && console.error("Failed to get the signed-in MSN Play player:", tf), null
        }
      }
      async signIn() {
        var ff;
        return null !== (ff = (0, Ef.d)()) && void 0 !== ff ? ff : await window.$msstart.signInAsync()
      }
    }
    const zf = 20,
      uf = {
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
      Xf = {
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
    class of extends bf.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await sf(), new of
      }
      playVideoAd(ff, tf) {
        this.playVideoOrRewarded("video", ff, ff)
      }
      playRewarded(ff, tf) {
        this.playVideoOrRewarded("rewarded", ff, tf)
      }
      canShowBloxdAd(ff) {
        for (const tf in Xf)
          if (ff.adId in Xf[tf]) return !1;
        return !0
      }
      async renderBanner(ff) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Lf.b)(ff)}: msn placement is already showing so not requesting`);
        const tf = Xf[ff.adType][ff.adId];
        if ((0, nf.D)(tf)) return void console.warn(`AD ${(0,Lf.b)(ff)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const If = [];
        for (const bf of tf)
          for (const ff of uf[bf])
            if (ff.width <= window.innerWidth - 40 && ff.height <= window.innerHeight - 40) {
              const tf = {
                placement: bf,
                width: ff.width,
                height: ff.height
              };
              if (!If.some((ff => wf(tf, ff)))) {
                If.push(tf);
                break
              }
            } if (If.length > 0) {
          console.log(`AD ${(0,Lf.b)(ff)}: Attempting to show msn units: `, If);
          const tf = If.map((ff => `${ff.placement}:${ff.width}x${ff.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Lf.b)(ff),
            renderPromise: window.$msstart.showDisplayAdsAsync(tf).then((() => {
              console.log(`AD ${(0,Lf.b)(ff)}: Successfully request msn banner ad`)
            })).catch((tf => {
              console.log(`AD ${(0,Lf.b)(ff)}: Error while requesting msn banner ad`, tf)
            }))
          }
        } else console.warn(`AD ${(0,Lf.b)(ff)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ff) {
        null !== this.currentlyShowingBannerPlacement && (0, Lf.b)(ff) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Lf.b)(ff)}: Attempting to clear msn banner ads for banner`, ff), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (ff) {
          console.log("AD: Error while clearing all msn banner ads", ff)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(ff, tf, If) {
        const bf = tf => {
          console.error(`AD: Error while playing MSN ${ff} ad: `, tf), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), If()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ff} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const If = async () => {
            try {
              const If = await window.$msstart.loadAdsAsync("rewarded" === ff),
                bf = await window.$msstart.showAdsAsync(If.instanceId);
              this.clearAllBannerAds(), await bf.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ff} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), tf()
            } catch (If) {
              bf(If)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), If()
        } else bf(`AD: Can't play MSN ${ff} ad because sdk is not loaded`)
      }
    }

    function Cf(ff) {
      let tf, If;
      switch (ff.placement) {
        case "top":
          tf = (window.innerWidth - ff.width) / 2, If = zf;
          break;
        case "right":
          tf = window.innerWidth - ff.width - zf, If = window.innerHeight / 2 - ff.height / 2 - 10;
          break;
        case "left":
          tf = zf, If = window.innerHeight / 2 - ff.height / 2 - 10
      }
      return {
        x1: tf,
        y1: If,
        x2: tf + ff.width,
        y2: If + ff.height
      }
    }

    function wf(ff, tf) {
      const If = Cf(ff),
        bf = Cf(tf);
      return !(If.x2 <= bf.x1 || bf.x2 <= If.x1 || If.y2 <= bf.y1 || bf.y2 <= If.y1)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);