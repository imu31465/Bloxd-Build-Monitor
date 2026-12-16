export const id = 204;
export const ids = [204];
export const modules = {
  9783: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      BloxdMsnAccountSdk: () => tw,
      MsnSdkAdaptor: () => Ew
    });
    var Fw = Uw(1775),
      Dw = Uw(1512),
      uw = Uw(6424),
      jw = Uw(797),
      pw = Uw(2341);
    const ow = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let Lw = null;

    function Kw() {
      return Lw ??= async function() {
        await (0, Dw.b)(ow, {}, !1);
        for (let ww = 0; ww < 50 && !window.$msstart; ww++) await (0, jw.H)(100)
      }(), Lw
    }
    class tw {
      constructor() {}
      static async setup() {
        if (null !== (0, pw.c)()) return new tw;
        try {
          await Promise.race([Kw(), (0, jw.H)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ww) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ww), null
        }
        return window.$msstart ? new tw : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ww = (0, pw.c)();
        if (null !== ww) return ww;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, jw.H)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Pw) {
          return "USER_NOT_CONSENTED" !== (null === Pw || void 0 === Pw ? void 0 : Pw.code) && console.error("Failed to get the signed-in MSN Play player:", Pw), null
        }
      }
      async signIn() {
        var ww;
        return null !== (ww = (0, pw.c)()) && void 0 !== ww ? ww : await window.$msstart.signInAsync()
      }
      async iap() {
        var ww;
        await Kw();
        const Pw = null === (ww = window.$msstart) || void 0 === ww ? void 0 : ww.iap;
        if (void 0 === Pw) throw new Error("MSN Play's SDK has no in-app purchases");
        return Pw
      }
    }
    const ew = 20,
      Qw = {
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
      hw = {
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
    class Ew extends Fw.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await Kw(), new Ew
      }
      playVideoAd(ww, Pw) {
        this.playVideoOrRewarded("video", ww, ww)
      }
      playRewarded(ww, Pw) {
        this.playVideoOrRewarded("rewarded", ww, Pw)
      }
      canShowBloxdAd(ww) {
        for (const Pw in hw)
          if (ww.adId in hw[Pw]) return !1;
        return !0
      }
      async renderBanner(ww) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,uw.e)(ww)}: msn placement is already showing so not requesting`);
        const Pw = hw[ww.adType][ww.adId];
        if ((0, jw.C)(Pw)) return void console.warn(`AD ${(0,uw.e)(ww)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const Uw = [];
        for (const Fw of Pw)
          for (const ww of Qw[Fw])
            if (ww.width <= window.innerWidth - 40 && ww.height <= window.innerHeight - 40) {
              const Pw = {
                placement: Fw,
                width: ww.width,
                height: ww.height
              };
              if (!Uw.some((ww => gw(Pw, ww)))) {
                Uw.push(Pw);
                break
              }
            } if (Uw.length > 0) {
          console.log(`AD ${(0,uw.e)(ww)}: Attempting to show msn units: `, Uw);
          const Pw = Uw.map((ww => `${ww.placement}:${ww.width}x${ww.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, uw.e)(ww),
            renderPromise: window.$msstart.showDisplayAdsAsync(Pw).then((() => {
              console.log(`AD ${(0,uw.e)(ww)}: Successfully request msn banner ad`)
            })).catch((Pw => {
              console.log(`AD ${(0,uw.e)(ww)}: Error while requesting msn banner ad`, Pw)
            }))
          }
        } else console.warn(`AD ${(0,uw.e)(ww)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ww) {
        null !== this.currentlyShowingBannerPlacement && (0, uw.e)(ww) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,uw.e)(ww)}: Attempting to clear msn banner ads for banner`, ww), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (ww) {
          console.log("AD: Error while clearing all msn banner ads", ww)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(ww, Pw, Uw) {
        const Fw = Pw => {
          console.error(`AD: Error while playing MSN ${ww} ad: `, Pw), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Uw()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ww} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const Uw = async () => {
            try {
              const Uw = await window.$msstart.loadAdsAsync("rewarded" === ww),
                Fw = await window.$msstart.showAdsAsync(Uw.instanceId);
              this.clearAllBannerAds(), await Fw.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ww} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Pw()
            } catch (Uw) {
              Fw(Uw)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), Uw()
        } else Fw(`AD: Can't play MSN ${ww} ad because sdk is not loaded`)
      }
    }

    function Zw(ww) {
      let Pw, Uw;
      switch (ww.placement) {
        case "top":
          Pw = (window.innerWidth - ww.width) / 2, Uw = ew;
          break;
        case "right":
          Pw = window.innerWidth - ww.width - ew, Uw = window.innerHeight / 2 - ww.height / 2 - 10;
          break;
        case "left":
          Pw = ew, Uw = window.innerHeight / 2 - ww.height / 2 - 10
      }
      return {
        x1: Pw,
        y1: Uw,
        x2: Pw + ww.width,
        y2: Uw + ww.height
      }
    }

    function gw(ww, Pw) {
      const Uw = Zw(ww),
        Fw = Zw(Pw);
      return !(Uw.x2 <= Fw.x1 || Fw.x2 <= Uw.x1 || Uw.y2 <= Fw.y1 || Fw.y2 <= Uw.y1)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);