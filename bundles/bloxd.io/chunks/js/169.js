export const id = 169;
export const ids = [169];
export const modules = {
  7997: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      BloxdMsnAccountSdk: () => Nr,
      MsnSdkAdaptor: () => ar
    });
    var pr = tr(1508),
      sr = tr(1293),
      Kr = tr(5067),
      Cr = tr(674),
      br = tr(1974);
    const kr = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Sr = null;

    function Rr() {
      return Sr ??= async function() {
        await (0, sr.b)(kr, {}, !1);
        for (let rr = 0; rr < 50 && !window.$msstart; rr++) await (0, Cr.ab)(100)
      }(), Sr
    }
    class Nr {
      constructor() {}
      static async setup() {
        if (null !== (0, br.b)()) return new Nr;
        try {
          await Promise.race([Rr(), (0, Cr.ab)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (rr) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", rr), null
        }
        return window.$msstart ? new Nr : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const rr = (0, br.b)();
        if (null !== rr) return rr;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Cr.ab)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Lr) {
          return "USER_NOT_CONSENTED" !== (null === Lr || void 0 === Lr ? void 0 : Lr.code) && console.error("Failed to get the signed-in MSN Play player:", Lr), null
        }
      }
      async signIn() {
        var rr;
        return null !== (rr = (0, br.b)()) && void 0 !== rr ? rr : await window.$msstart.signInAsync()
      }
    }
    const yr = 20,
      qr = {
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
    class ar extends pr.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Rr(), new ar
      }
      playVideoAd(rr, Lr) {
        this.playVideoOrRewarded("video", rr, rr)
      }
      playRewarded(rr, Lr) {
        this.playVideoOrRewarded("rewarded", rr, Lr)
      }
      canShowBloxdAd(rr) {
        for (const Lr in Br)
          if (rr.adId in Br[Lr]) return !1;
        return !0
      }
      async renderBanner(rr) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Kr.e)(rr)}: msn placement is already showing so not requesting`);
        const Lr = Br[rr.adType][rr.adId];
        if ((0, Cr.R)(Lr)) return void console.warn(`AD ${(0,Kr.e)(rr)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const tr = [];
        for (const pr of Lr)
          for (const rr of qr[pr])
            if (rr.width <= window.innerWidth - 40 && rr.height <= window.innerHeight - 40) {
              const Lr = {
                placement: pr,
                width: rr.width,
                height: rr.height
              };
              if (!tr.some((rr => Zr(Lr, rr)))) {
                tr.push(Lr);
                break
              }
            } if (tr.length > 0) {
          console.log(`AD ${(0,Kr.e)(rr)}: Attempting to show msn units: `, tr);
          const Lr = tr.map((rr => `${rr.placement}:${rr.width}x${rr.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, Kr.e)(rr),
            renderPromise: window.$msstart.showDisplayAdsAsync(Lr).then((() => {
              console.log(`AD ${(0,Kr.e)(rr)}: Successfully request msn banner ad`)
            })).catch((Lr => {
              console.log(`AD ${(0,Kr.e)(rr)}: Error while requesting msn banner ad`, Lr)
            }))
          }
        } else console.warn(`AD ${(0,Kr.e)(rr)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(rr) {
        null !== this.currentlyShowingBannerPlacement && (0, Kr.e)(rr) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Kr.e)(rr)}: Attempting to clear msn banner ads for banner`, rr), await this.clearAllBannerAds())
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
      playVideoOrRewarded(rr, Lr, tr) {
        const pr = Lr => {
          console.error(`AD: Error while playing MSN ${rr} ad: `, Lr), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), tr()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${rr} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const tr = async () => {
            try {
              const tr = await window.$msstart.loadAdsAsync("rewarded" === rr),
                pr = await window.$msstart.showAdsAsync(tr.instanceId);
              this.clearAllBannerAds(), await pr.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${rr} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Lr()
            } catch (tr) {
              pr(tr)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), tr()
        } else pr(`AD: Can't play MSN ${rr} ad because sdk is not loaded`)
      }
    }

    function er(rr) {
      let Lr, tr;
      switch (rr.placement) {
        case "top":
          Lr = (window.innerWidth - rr.width) / 2, tr = yr;
          break;
        case "right":
          Lr = window.innerWidth - rr.width - yr, tr = window.innerHeight / 2 - rr.height / 2 - 10;
          break;
        case "left":
          Lr = yr, tr = window.innerHeight / 2 - rr.height / 2 - 10
      }
      return {
        x1: Lr,
        y1: tr,
        x2: Lr + rr.width,
        y2: tr + rr.height
      }
    }

    function Zr(rr, Lr) {
      const tr = er(rr),
        pr = er(Lr);
      return !(tr.x2 <= pr.x1 || pr.x2 <= tr.x1 || tr.y2 <= pr.y1 || pr.y2 <= tr.y1)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);