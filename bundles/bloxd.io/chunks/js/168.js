export const id = 168;
export const ids = [168];
export const modules = {
  8426: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      BloxdMsnAccountSdk: () => Xs,
      MsnSdkAdaptor: () => Os
    });
    var Ps = qs(1647),
      as = qs(1444),
      Ys = qs(5334),
      bs = qs(766),
      gs = qs(2094);
    const vs = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Fs = null;

    function zs() {
      return Fs ??= async function() {
        await (0, as.e)(vs, {}, !1);
        for (let ss = 0; ss < 50 && !window.$msstart; ss++) await (0, bs.O)(100)
      }(), Fs
    }
    class Xs {
      constructor() {}
      static async setup() {
        if (null !== (0, gs.b)()) return new Xs;
        try {
          await Promise.race([zs(), (0, bs.O)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ss) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ss), null
        }
        return window.$msstart ? new Xs : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ss = (0, gs.b)();
        if (null !== ss) return ss;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, bs.O)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Ms) {
          return "USER_NOT_CONSENTED" !== (null === Ms || void 0 === Ms ? void 0 : Ms.code) && console.error("Failed to get the signed-in MSN Play player:", Ms), null
        }
      }
      async signIn() {
        var ss;
        return null !== (ss = (0, gs.b)()) && void 0 !== ss ? ss : await window.$msstart.signInAsync()
      }
    }
    const ds = 20,
      os = {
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
      Bs = {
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
    class Os extends Ps.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await zs(), new Os
      }
      playVideoAd(ss, Ms) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, Ms) {
        this.playVideoOrRewarded("rewarded", ss, Ms)
      }
      canShowBloxdAd(ss) {
        for (const Ms in Bs)
          if (ss.adId in Bs[Ms]) return !1;
        return !0
      }
      async renderBanner(ss) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Ys.b)(ss)}: msn placement is already showing so not requesting`);
        const Ms = Bs[ss.adType][ss.adId];
        if ((0, bs.F)(Ms)) return void console.warn(`AD ${(0,Ys.b)(ss)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const qs = [];
        for (const Ps of Ms)
          for (const ss of os[Ps])
            if (ss.width <= window.innerWidth - 40 && ss.height <= window.innerHeight - 40) {
              const Ms = {
                placement: Ps,
                width: ss.width,
                height: ss.height
              };
              if (!qs.some((ss => Ds(Ms, ss)))) {
                qs.push(Ms);
                break
              }
            } if (qs.length > 0) {
          console.log(`AD ${(0,Ys.b)(ss)}: Attempting to show msn units: `, qs);
          const Ms = qs.map((ss => `${ss.placement}:${ss.width}x${ss.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Ys.b)(ss),
            renderPromise: window.$msstart.showDisplayAdsAsync(Ms).then((() => {
              console.log(`AD ${(0,Ys.b)(ss)}: Successfully request msn banner ad`)
            })).catch((Ms => {
              console.log(`AD ${(0,Ys.b)(ss)}: Error while requesting msn banner ad`, Ms)
            }))
          }
        } else console.warn(`AD ${(0,Ys.b)(ss)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ss) {
        null !== this.currentlyShowingBannerPlacement && (0, Ys.b)(ss) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Ys.b)(ss)}: Attempting to clear msn banner ads for banner`, ss), await this.clearAllBannerAds())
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
      playVideoOrRewarded(ss, Ms, qs) {
        const Ps = Ms => {
          console.error(`AD: Error while playing MSN ${ss} ad: `, Ms), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), qs()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const qs = async () => {
            try {
              const qs = await window.$msstart.loadAdsAsync("rewarded" === ss),
                Ps = await window.$msstart.showAdsAsync(qs.instanceId);
              this.clearAllBannerAds(), await Ps.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ss} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Ms()
            } catch (qs) {
              Ps(qs)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), qs()
        } else Ps(`AD: Can't play MSN ${ss} ad because sdk is not loaded`)
      }
    }

    function is(ss) {
      let Ms, qs;
      switch (ss.placement) {
        case "top":
          Ms = (window.innerWidth - ss.width) / 2, qs = ds;
          break;
        case "right":
          Ms = window.innerWidth - ss.width - ds, qs = window.innerHeight / 2 - ss.height / 2 - 10;
          break;
        case "left":
          Ms = ds, qs = window.innerHeight / 2 - ss.height / 2 - 10
      }
      return {
        x1: Ms,
        y1: qs,
        x2: Ms + ss.width,
        y2: qs + ss.height
      }
    }

    function Ds(ss, Ms) {
      const qs = is(ss),
        Ps = is(Ms);
      return !(qs.x2 <= Ps.x1 || Ps.x2 <= qs.x1 || qs.y2 <= Ps.y1 || Ps.y2 <= qs.y1)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);