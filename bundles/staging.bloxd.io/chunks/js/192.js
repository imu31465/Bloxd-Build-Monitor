export const id = 192;
export const ids = [192];
export const modules = {
  9428: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      BloxdMsnAccountSdk: () => lp,
      MsnSdkAdaptor: () => Cp
    });
    var Zp = gp(1808),
      Tp = gp(1506),
      zp = gp(6254),
      Op = gp(776),
      Dp = gp(2327);
    const ap = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Bp = null;

    function Ip() {
      return Bp ??= async function() {
        await (0, Tp.c)(ap, {}, !1);
        for (let pp = 0; pp < 50 && !window.$msstart; pp++) await (0, Op.J)(100)
      }(), Bp
    }
    class lp {
      constructor() {}
      static async setup() {
        if (null !== (0, Dp.e)()) return new lp;
        try {
          await Promise.race([Ip(), (0, Op.J)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (pp) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", pp), null
        }
        return window.$msstart ? new lp : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const pp = (0, Dp.e)();
        if (null !== pp) return pp;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Op.J)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (op) {
          return "USER_NOT_CONSENTED" !== (null === op || void 0 === op ? void 0 : op.code) && console.error("Failed to get the signed-in MSN Play player:", op), null
        }
      }
      async signIn() {
        var pp;
        return null !== (pp = (0, Dp.e)()) && void 0 !== pp ? pp : await window.$msstart.signInAsync()
      }
    }
    const bp = 20,
      jp = {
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
      qp = {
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
    class Cp extends Zp.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Ip(), new Cp
      }
      playVideoAd(pp, op) {
        this.playVideoOrRewarded("video", pp, pp)
      }
      playRewarded(pp, op) {
        this.playVideoOrRewarded("rewarded", pp, op)
      }
      canShowBloxdAd(pp) {
        for (const op in qp)
          if (pp.adId in qp[op]) return !1;
        return !0
      }
      async renderBanner(pp) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,zp.d)(pp)}: msn placement is already showing so not requesting`);
        const op = qp[pp.adType][pp.adId];
        if ((0, Op.G)(op)) return void console.warn(`AD ${(0,zp.d)(pp)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const gp = [];
        for (const Zp of op)
          for (const pp of jp[Zp])
            if (pp.width <= window.innerWidth - 40 && pp.height <= window.innerHeight - 40) {
              const op = {
                placement: Zp,
                width: pp.width,
                height: pp.height
              };
              if (!gp.some((pp => Up(op, pp)))) {
                gp.push(op);
                break
              }
            } if (gp.length > 0) {
          console.log(`AD ${(0,zp.d)(pp)}: Attempting to show msn units: `, gp);
          const op = gp.map((pp => `${pp.placement}:${pp.width}x${pp.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, zp.d)(pp),
            renderPromise: window.$msstart.showDisplayAdsAsync(op).then((() => {
              console.log(`AD ${(0,zp.d)(pp)}: Successfully request msn banner ad`)
            })).catch((op => {
              console.log(`AD ${(0,zp.d)(pp)}: Error while requesting msn banner ad`, op)
            }))
          }
        } else console.warn(`AD ${(0,zp.d)(pp)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(pp) {
        null !== this.currentlyShowingBannerPlacement && (0, zp.d)(pp) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,zp.d)(pp)}: Attempting to clear msn banner ads for banner`, pp), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (pp) {
          console.log("AD: Error while clearing all msn banner ads", pp)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(pp, op, gp) {
        const Zp = op => {
          console.error(`AD: Error while playing MSN ${pp} ad: `, op), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), gp()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${pp} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const gp = async () => {
            try {
              const gp = await window.$msstart.loadAdsAsync("rewarded" === pp),
                Zp = await window.$msstart.showAdsAsync(gp.instanceId);
              this.clearAllBannerAds(), await Zp.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${pp} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), op()
            } catch (gp) {
              Zp(gp)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), gp()
        } else Zp(`AD: Can't play MSN ${pp} ad because sdk is not loaded`)
      }
    }

    function ip(pp) {
      let op, gp;
      switch (pp.placement) {
        case "top":
          op = (window.innerWidth - pp.width) / 2, gp = bp;
          break;
        case "right":
          op = window.innerWidth - pp.width - bp, gp = window.innerHeight / 2 - pp.height / 2 - 10;
          break;
        case "left":
          op = bp, gp = window.innerHeight / 2 - pp.height / 2 - 10
      }
      return {
        x1: op,
        y1: gp,
        x2: op + pp.width,
        y2: gp + pp.height
      }
    }

    function Up(pp, op) {
      const gp = ip(pp),
        Zp = ip(op);
      return !(gp.x2 <= Zp.x1 || Zp.x2 <= gp.x1 || gp.y2 <= Zp.y1 || Zp.y2 <= gp.y1)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);