export const id = 169;
export const ids = [169];
export const modules = {
  8057: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      BloxdMsnAccountSdk: () => qF,
      MsnSdkAdaptor: () => sF
    });
    var HF = pF(1516),
      oF = pF(1291),
      vF = pF(5106),
      WF = pF(654),
      tF = pF(1996);
    const KF = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let zF = null;

    function CF() {
      return zF ??= async function() {
        await (0, oF.e)(KF, {}, !1);
        for (let FF = 0; FF < 50 && !window.$msstart; FF++) await (0, WF.Z)(100)
      }(), zF
    }
    class qF {
      constructor() {}
      static async setup() {
        if (null !== (0, tF.d)()) return new qF;
        try {
          await Promise.race([CF(), (0, WF.Z)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (FF) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", FF), null
        }
        return window.$msstart ? new qF : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const FF = (0, tF.d)();
        if (null !== FF) return FF;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, WF.Z)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (jF) {
          return "USER_NOT_CONSENTED" !== (null === jF || void 0 === jF ? void 0 : jF.code) && console.error("Failed to get the signed-in MSN Play player:", jF), null
        }
      }
      async signIn() {
        var FF;
        return null !== (FF = (0, tF.d)()) && void 0 !== FF ? FF : await window.$msstart.signInAsync()
      }
    }
    const gF = 20,
      iF = {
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
      lF = {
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
    class sF extends HF.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await CF(), new sF
      }
      playVideoAd(FF, jF) {
        this.playVideoOrRewarded("video", FF, FF)
      }
      playRewarded(FF, jF) {
        this.playVideoOrRewarded("rewarded", FF, jF)
      }
      canShowBloxdAd(FF) {
        for (const jF in lF)
          if (FF.adId in lF[jF]) return !1;
        return !0
      }
      async renderBanner(FF) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,vF.b)(FF)}: msn placement is already showing so not requesting`);
        const jF = lF[FF.adType][FF.adId];
        if ((0, WF.P)(jF)) return void console.warn(`AD ${(0,vF.b)(FF)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const pF = [];
        for (const HF of jF)
          for (const FF of iF[HF])
            if (FF.width <= window.innerWidth - 40 && FF.height <= window.innerHeight - 40) {
              const jF = {
                placement: HF,
                width: FF.width,
                height: FF.height
              };
              if (!pF.some((FF => yF(jF, FF)))) {
                pF.push(jF);
                break
              }
            } if (pF.length > 0) {
          console.log(`AD ${(0,vF.b)(FF)}: Attempting to show msn units: `, pF);
          const jF = pF.map((FF => `${FF.placement}:${FF.width}x${FF.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, vF.b)(FF),
            renderPromise: window.$msstart.showDisplayAdsAsync(jF).then((() => {
              console.log(`AD ${(0,vF.b)(FF)}: Successfully request msn banner ad`)
            })).catch((jF => {
              console.log(`AD ${(0,vF.b)(FF)}: Error while requesting msn banner ad`, jF)
            }))
          }
        } else console.warn(`AD ${(0,vF.b)(FF)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(FF) {
        null !== this.currentlyShowingBannerPlacement && (0, vF.b)(FF) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,vF.b)(FF)}: Attempting to clear msn banner ads for banner`, FF), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (FF) {
          console.log("AD: Error while clearing all msn banner ads", FF)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(FF, jF, pF) {
        const HF = jF => {
          console.error(`AD: Error while playing MSN ${FF} ad: `, jF), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), pF()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${FF} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const pF = async () => {
            try {
              const pF = await window.$msstart.loadAdsAsync("rewarded" === FF),
                HF = await window.$msstart.showAdsAsync(pF.instanceId);
              this.clearAllBannerAds(), await HF.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${FF} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), jF()
            } catch (pF) {
              HF(pF)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), pF()
        } else HF(`AD: Can't play MSN ${FF} ad because sdk is not loaded`)
      }
    }

    function ZF(FF) {
      let jF, pF;
      switch (FF.placement) {
        case "top":
          jF = (window.innerWidth - FF.width) / 2, pF = gF;
          break;
        case "right":
          jF = window.innerWidth - FF.width - gF, pF = window.innerHeight / 2 - FF.height / 2 - 10;
          break;
        case "left":
          jF = gF, pF = window.innerHeight / 2 - FF.height / 2 - 10
      }
      return {
        x1: jF,
        y1: pF,
        x2: jF + FF.width,
        y2: pF + FF.height
      }
    }

    function yF(FF, jF) {
      const pF = ZF(FF),
        HF = ZF(jF);
      return !(pF.x2 <= HF.x1 || HF.x2 <= pF.x1 || pF.y2 <= HF.y1 || HF.y2 <= pF.y1)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);