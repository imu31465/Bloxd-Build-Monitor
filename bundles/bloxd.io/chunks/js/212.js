export const id = 212;
export const ids = [212];
export const modules = {
  10263: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      BloxdMsnAccountSdk: () => Ak,
      MsnSdkAdaptor: () => Lk
    });
    var rk = jk(1796),
      Yk = jk(1516),
      Qk = jk(6523),
      wk = jk(776),
      Tk = jk(2359);
    const ck = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let yk = null;

    function Uk() {
      return yk ??= async function() {
        await (0, Yk.b)(ck, {}, !1);
        for (let kk = 0; kk < 50 && !window.$msstart; kk++) await (0, wk.F)(100)
      }(), yk
    }
    class Ak {
      constructor() {}
      static async setup() {
        if (null !== (0, Tk.e)()) return new Ak;
        try {
          await Promise.race([Uk(), (0, wk.F)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (kk) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", kk), null
        }
        return window.$msstart ? new Ak : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const kk = (0, Tk.e)();
        if (null !== kk) return kk;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, wk.F)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Rk) {
          return "USER_NOT_CONSENTED" !== (null === Rk || void 0 === Rk ? void 0 : Rk.code) && console.error("Failed to get the signed-in MSN Play player:", Rk), null
        }
      }
      async signIn() {
        var kk;
        return null !== (kk = (0, Tk.e)()) && void 0 !== kk ? kk : await window.$msstart.signInAsync()
      }
      async iap() {
        var kk;
        await Uk();
        const Rk = null === (kk = window.$msstart) || void 0 === kk ? void 0 : kk.iap;
        if (void 0 === Rk) throw new Error("MSN Play's SDK has no in-app purchases");
        return Rk
      }
    }
    const Ck = 20,
      Ek = {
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
      Gk = {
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
    class Lk extends rk.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Uk(), new Lk
      }
      playVideoAd(kk, Rk) {
        this.playVideoOrRewarded("video", kk, kk)
      }
      playRewarded(kk, Rk) {
        this.playVideoOrRewarded("rewarded", kk, Rk)
      }
      canShowBloxdAd(kk) {
        for (const Rk in Gk)
          if (kk.adId in Gk[Rk]) return !1;
        return !0
      }
      async renderBanner(kk) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Qk.b)(kk)}: msn placement is already showing so not requesting`);
        const Rk = Gk[kk.adType][kk.adId];
        if ((0, wk.B)(Rk)) return void console.warn(`AD ${(0,Qk.b)(kk)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const jk = [];
        for (const rk of Rk)
          for (const kk of Ek[rk])
            if (kk.width <= window.innerWidth - 40 && kk.height <= window.innerHeight - 40) {
              const Rk = {
                placement: rk,
                width: kk.width,
                height: kk.height
              };
              if (!jk.some((kk => bk(Rk, kk)))) {
                jk.push(Rk);
                break
              }
            } if (jk.length > 0) {
          console.log(`AD ${(0,Qk.b)(kk)}: Attempting to show msn units: `, jk);
          const Rk = jk.map((kk => `${kk.placement}:${kk.width}x${kk.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Qk.b)(kk),
            renderPromise: window.$msstart.showDisplayAdsAsync(Rk).then((() => {
              console.log(`AD ${(0,Qk.b)(kk)}: Successfully request msn banner ad`)
            })).catch((Rk => {
              console.log(`AD ${(0,Qk.b)(kk)}: Error while requesting msn banner ad`, Rk)
            }))
          }
        } else console.warn(`AD ${(0,Qk.b)(kk)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(kk) {
        null !== this.currentlyShowingBannerPlacement && (0, Qk.b)(kk) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Qk.b)(kk)}: Attempting to clear msn banner ads for banner`, kk), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (kk) {
          console.log("AD: Error while clearing all msn banner ads", kk)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(kk, Rk, jk) {
        const rk = Rk => {
          console.error(`AD: Error while playing MSN ${kk} ad: `, Rk), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), jk()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const jk = async () => {
            try {
              const jk = await window.$msstart.loadAdsAsync("rewarded" === kk),
                rk = await window.$msstart.showAdsAsync(jk.instanceId);
              this.clearAllBannerAds(), await rk.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Rk()
            } catch (jk) {
              rk(jk)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), jk()
        } else rk(`AD: Can't play MSN ${kk} ad because sdk is not loaded`)
      }
    }

    function Dk(kk) {
      let Rk, jk;
      switch (kk.placement) {
        case "top":
          Rk = (window.innerWidth - kk.width) / 2, jk = Ck;
          break;
        case "right":
          Rk = window.innerWidth - kk.width - Ck, jk = window.innerHeight / 2 - kk.height / 2 - 10;
          break;
        case "left":
          Rk = Ck, jk = window.innerHeight / 2 - kk.height / 2 - 10
      }
      return {
        x1: Rk,
        y1: jk,
        x2: Rk + kk.width,
        y2: jk + kk.height
      }
    }

    function bk(kk, Rk) {
      const jk = Dk(kk),
        rk = Dk(Rk);
      return !(jk.x2 <= rk.x1 || rk.x2 <= jk.x1 || jk.y2 <= rk.y1 || rk.y2 <= jk.y1)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);