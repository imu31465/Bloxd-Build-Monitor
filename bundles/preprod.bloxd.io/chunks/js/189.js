export const id = 189;
export const ids = [189];
export const modules = {
  9174: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      BloxdMsnAccountSdk: () => hT,
      MsnSdkAdaptor: () => FT
    });
    var dT = NT(1698),
      yT = NT(1398),
      rT = NT(6024),
      xT = NT(727),
      YT = NT(2213);
    const GT = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let oT = null;

    function VT() {
      return oT ??= async function() {
        await (0, yT.d)(GT, {}, !1);
        for (let TT = 0; TT < 50 && !window.$msstart; TT++) await (0, xT.w)(100)
      }(), oT
    }
    class hT {
      constructor() {}
      static async setup() {
        if (null !== (0, YT.b)()) return new hT;
        try {
          await Promise.race([VT(), (0, xT.w)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (TT) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", TT), null
        }
        return window.$msstart ? new hT : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const TT = (0, YT.b)();
        if (null !== TT) return TT;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, xT.w)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (wT) {
          return "USER_NOT_CONSENTED" !== (null === wT || void 0 === wT ? void 0 : wT.code) && console.error("Failed to get the signed-in MSN Play player:", wT), null
        }
      }
      async signIn() {
        var TT;
        return null !== (TT = (0, YT.b)()) && void 0 !== TT ? TT : await window.$msstart.signInAsync()
      }
    }
    const mT = 20,
      WT = {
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
      BT = {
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
    class FT extends dT.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await VT(), new FT
      }
      playVideoAd(TT, wT) {
        this.playVideoOrRewarded("video", TT, TT)
      }
      playRewarded(TT, wT) {
        this.playVideoOrRewarded("rewarded", TT, wT)
      }
      canShowBloxdAd(TT) {
        for (const wT in BT)
          if (TT.adId in BT[wT]) return !1;
        return !0
      }
      async renderBanner(TT) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,rT.e)(TT)}: msn placement is already showing so not requesting`);
        const wT = BT[TT.adType][TT.adId];
        if ((0, xT.s)(wT)) return void console.warn(`AD ${(0,rT.e)(TT)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const NT = [];
        for (const dT of wT)
          for (const TT of WT[dT])
            if (TT.width <= window.innerWidth - 40 && TT.height <= window.innerHeight - 40) {
              const wT = {
                placement: dT,
                width: TT.width,
                height: TT.height
              };
              if (!NT.some((TT => ST(wT, TT)))) {
                NT.push(wT);
                break
              }
            } if (NT.length > 0) {
          console.log(`AD ${(0,rT.e)(TT)}: Attempting to show msn units: `, NT);
          const wT = NT.map((TT => `${TT.placement}:${TT.width}x${TT.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, rT.e)(TT),
            renderPromise: window.$msstart.showDisplayAdsAsync(wT).then((() => {
              console.log(`AD ${(0,rT.e)(TT)}: Successfully request msn banner ad`)
            })).catch((wT => {
              console.log(`AD ${(0,rT.e)(TT)}: Error while requesting msn banner ad`, wT)
            }))
          }
        } else console.warn(`AD ${(0,rT.e)(TT)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(TT) {
        null !== this.currentlyShowingBannerPlacement && (0, rT.e)(TT) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,rT.e)(TT)}: Attempting to clear msn banner ads for banner`, TT), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (TT) {
          console.log("AD: Error while clearing all msn banner ads", TT)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(TT, wT, NT) {
        const dT = wT => {
          console.error(`AD: Error while playing MSN ${TT} ad: `, wT), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), NT()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${TT} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const NT = async () => {
            try {
              const NT = await window.$msstart.loadAdsAsync("rewarded" === TT),
                dT = await window.$msstart.showAdsAsync(NT.instanceId);
              this.clearAllBannerAds(), await dT.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${TT} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), wT()
            } catch (NT) {
              dT(NT)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), NT()
        } else dT(`AD: Can't play MSN ${TT} ad because sdk is not loaded`)
      }
    }

    function RT(TT) {
      let wT, NT;
      switch (TT.placement) {
        case "top":
          wT = (window.innerWidth - TT.width) / 2, NT = mT;
          break;
        case "right":
          wT = window.innerWidth - TT.width - mT, NT = window.innerHeight / 2 - TT.height / 2 - 10;
          break;
        case "left":
          wT = mT, NT = window.innerHeight / 2 - TT.height / 2 - 10
      }
      return {
        x1: wT,
        y1: NT,
        x2: wT + TT.width,
        y2: NT + TT.height
      }
    }

    function ST(TT, wT) {
      const NT = RT(TT),
        dT = RT(wT);
      return !(NT.x2 <= dT.x1 || dT.x2 <= NT.x1 || NT.y2 <= dT.y1 || dT.y2 <= NT.y1)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);