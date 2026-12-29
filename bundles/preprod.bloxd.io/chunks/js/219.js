export const id = 219;
export const ids = [219];
export const modules = {
  11319: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      BloxdMsnAccountSdk: () => uk,
      MsnSdkAdaptor: () => Pk
    });
    var Xk = Ck(1801),
      Sk = Ck(1477),
      Tk = Ck(2472),
      wk = Ck(7135),
      ik = Ck(435),
      Gk = Ck(2464);
    const Vk = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Yk = null;

    function dk() {
      return Yk ??= async function() {
        await (0, Sk.c)(Vk, {}, !1);
        for (let kk = 0; kk < 50 && !window.$msstart; kk++) await (0, ik.P)(100)
      }(), Yk
    }
    class uk {
      constructor() {}
      static async setup() {
        if (null !== (0, Gk.b)()) return new uk;
        try {
          await Promise.race([dk(), (0, ik.P)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (kk) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", kk), null
        }
        return window.$msstart ? new uk : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const kk = (0, Gk.b)();
        if (null !== kk) return kk;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, ik.P)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (ek) {
          return "USER_NOT_CONSENTED" !== (null === ek || void 0 === ek ? void 0 : ek.code) && console.error("Failed to get the signed-in MSN Play player:", ek), null
        }
      }
      async signIn() {
        var kk;
        return null !== (kk = (0, Gk.b)()) && void 0 !== kk ? kk : await window.$msstart.signInAsync()
      }
      async iap() {
        var kk;
        await dk();
        const ek = null === (kk = window.$msstart) || void 0 === kk ? void 0 : kk.iap;
        if (void 0 === ek) throw new Error("MSN Play's SDK has no in-app purchases");
        return ek
      }
    }
    const Kk = 20,
      Qk = {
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
      Jk = {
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
    class Pk extends Xk.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await dk(), new Pk
      }
      playVideoAd(kk, ek) {
        this.playVideoOrRewarded("video", kk, kk)
      }
      playRewarded(kk, ek) {
        this.playVideoOrRewarded("rewarded", kk, ek)
      }
      canShowBloxdAd(kk) {
        for (const ek in Jk)
          if (kk.adId in Jk[ek]) return !1;
        return !0
      }
      async renderBanner(kk) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,wk.c)(kk)}: msn placement is already showing so not requesting`);
        const ek = Jk[kk.adType][kk.adId];
        if ((0, ik.L)(ek)) return void console.warn(`AD ${(0,wk.c)(kk)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Ck = [];
        for (const Xk of ek)
          for (const kk of Qk[Xk])
            if (kk.width <= window.innerWidth - 40 && kk.height <= window.innerHeight - 40) {
              const ek = {
                placement: Xk,
                width: kk.width,
                height: kk.height
              };
              if (!Ck.some((kk => ck(ek, kk)))) {
                Ck.push(ek);
                break
              }
            } if (Ck.length > 0) {
          console.log(`AD ${(0,wk.c)(kk)}: Attempting to show msn units: `, Ck);
          const ek = Ck.map((kk => `${kk.placement}:${kk.width}x${kk.height}`));
          for (const Sk of Ck)(0, Tk.e)(kk, "asked", Sk);
          const Xk = {
            isBeingCleared: !1
          };
          this.currentlyShowingBannerPlacement = {
            placementId: (0, wk.c)(kk),
            request: Xk,
            renderPromise: window.$msstart.showDisplayAdsAsync(ek).then((() => {
              if (console.log(`AD ${(0,wk.c)(kk)}: Successfully request msn banner ad`), !Xk.isBeingCleared)
                for (const ek of Ck)(0, Tk.e)(kk, "shown", ek)
            })).catch((ek => {
              console.log(`AD ${(0,wk.c)(kk)}: Error while requesting msn banner ad`, ek)
            }))
          }
        } else console.warn(`AD ${(0,wk.c)(kk)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(kk) {
        null !== this.currentlyShowingBannerPlacement && (0, wk.c)(kk) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,wk.c)(kk)}: Attempting to clear msn banner ads for banner`, kk), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (kk) {
          console.log("AD: Error while clearing all msn banner ads", kk)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(kk, ek, Ck) {
        const Xk = ek => {
          console.error(`AD: Error while playing MSN ${kk} ad: `, ek), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Ck()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Ck = async () => {
            try {
              const Ck = await window.$msstart.loadAdsAsync("rewarded" === kk),
                Xk = await window.$msstart.showAdsAsync(Ck.instanceId);
              this.clearAllBannerAds(), await Xk.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), ek()
            } catch (Ck) {
              Xk(Ck)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Ck()
        } else Xk(`AD: Can't play MSN ${kk} ad because sdk is not loaded`)
      }
    }

    function xk(kk) {
      let ek, Ck;
      switch (kk.placement) {
        case "top":
          ek = (window.innerWidth - kk.width) / 2, Ck = Kk;
          break;
        case "right":
          ek = window.innerWidth - kk.width - Kk, Ck = window.innerHeight / 2 - kk.height / 2 - 10;
          break;
        case "left":
          ek = Kk, Ck = window.innerHeight / 2 - kk.height / 2 - 10
      }
      return {
        x1: ek,
        y1: Ck,
        x2: ek + kk.width,
        y2: Ck + kk.height
      }
    }

    function ck(kk, ek) {
      const Ck = xk(kk),
        Xk = xk(ek);
      return !(Ck.x2 <= Xk.x1 || Xk.x2 <= Ck.x1 || Ck.y2 <= Xk.y1 || Xk.y2 <= Ck.y1)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);