export const id = 183;
export const ids = [183];
export const modules = {
  8967: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      BloxdMsnAccountSdk: () => nr,
      MsnSdkAdaptor: () => Nr
    });
    var mr = or(1579),
      xr = or(1310),
      Vr = or(5824),
      Zr = or(699),
      dr = or(2072);
    const Rr = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let gr = null;

    function Xr() {
      return gr ??= async function() {
        await (0, xr.b)(Rr, {}, !1);
        for (let rr = 0; rr < 50 && !window.$msstart; rr++) await (0, Zr.L)(100)
      }(), gr
    }
    class nr {
      constructor() {}
      static async setup() {
        if (null !== (0, dr.d)()) return new nr;
        try {
          await Promise.race([Xr(), (0, Zr.L)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (rr) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", rr), null
        }
        return window.$msstart ? new nr : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const rr = (0, dr.d)();
        if (null !== rr) return rr;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Zr.L)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Wr) {
          return "USER_NOT_CONSENTED" !== (null === Wr || void 0 === Wr ? void 0 : Wr.code) && console.error("Failed to get the signed-in MSN Play player:", Wr), null
        }
      }
      async signIn() {
        var rr;
        return null !== (rr = (0, dr.d)()) && void 0 !== rr ? rr : await window.$msstart.signInAsync()
      }
    }
    const Sr = 20,
      Er = {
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
      Br = {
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
    class Nr extends mr.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Xr(), new Nr
      }
      playVideoAd(rr, Wr) {
        this.playVideoOrRewarded("video", rr, rr)
      }
      playRewarded(rr, Wr) {
        this.playVideoOrRewarded("rewarded", rr, Wr)
      }
      canShowBloxdAd(rr) {
        for (const Wr in Br)
          if (rr.adId in Br[Wr]) return !1;
        return !0
      }
      async renderBanner(rr) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Vr.c)(rr)}: msn placement is already showing so not requesting`);
        const Wr = Br[rr.adType][rr.adId];
        if ((0, Zr.E)(Wr)) return void console.warn(`AD ${(0,Vr.c)(rr)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const or = [];
        for (const mr of Wr)
          for (const rr of Er[mr])
            if (rr.width <= window.innerWidth - 40 && rr.height <= window.innerHeight - 40) {
              const Wr = {
                placement: mr,
                width: rr.width,
                height: rr.height
              };
              if (!or.some((rr => zr(Wr, rr)))) {
                or.push(Wr);
                break
              }
            } if (or.length > 0) {
          console.log(`AD ${(0,Vr.c)(rr)}: Attempting to show msn units: `, or);
          const Wr = or.map((rr => `${rr.placement}:${rr.width}x${rr.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Vr.c)(rr),
            renderPromise: window.$msstart.showDisplayAdsAsync(Wr).then((() => {
              console.log(`AD ${(0,Vr.c)(rr)}: Successfully request msn banner ad`)
            })).catch((Wr => {
              console.log(`AD ${(0,Vr.c)(rr)}: Error while requesting msn banner ad`, Wr)
            }))
          }
        } else console.warn(`AD ${(0,Vr.c)(rr)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(rr) {
        null !== this.currentlyShowingBannerPlacement && (0, Vr.c)(rr) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Vr.c)(rr)}: Attempting to clear msn banner ads for banner`, rr), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (rr) {
          console.log("AD: Error while clearing all msn banner ads", rr)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(rr, Wr, or) {
        const mr = Wr => {
          console.error(`AD: Error while playing MSN ${rr} ad: `, Wr), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), or()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${rr} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const or = async () => {
            try {
              const or = await window.$msstart.loadAdsAsync("rewarded" === rr),
                mr = await window.$msstart.showAdsAsync(or.instanceId);
              this.clearAllBannerAds(), await mr.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${rr} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Wr()
            } catch (or) {
              mr(or)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), or()
        } else mr(`AD: Can't play MSN ${rr} ad because sdk is not loaded`)
      }
    }

    function Ur(rr) {
      let Wr, or;
      switch (rr.placement) {
        case "top":
          Wr = (window.innerWidth - rr.width) / 2, or = Sr;
          break;
        case "right":
          Wr = window.innerWidth - rr.width - Sr, or = window.innerHeight / 2 - rr.height / 2 - 10;
          break;
        case "left":
          Wr = Sr, or = window.innerHeight / 2 - rr.height / 2 - 10
      }
      return {
        x1: Wr,
        y1: or,
        x2: Wr + rr.width,
        y2: or + rr.height
      }
    }

    function zr(rr, Wr) {
      const or = Ur(rr),
        mr = Ur(Wr);
      return !(or.x2 <= mr.x1 || mr.x2 <= or.x1 || or.y2 <= mr.y1 || mr.y2 <= or.y1)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);