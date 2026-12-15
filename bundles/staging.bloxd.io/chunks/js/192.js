export const id = 192;
export const ids = [192];
export const modules = {
  9316: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      BloxdMsnAccountSdk: () => hO,
      MsnSdkAdaptor: () => wO
    });
    var kO = EO(1608),
      LO = EO(1339),
      zO = EO(6029),
      nO = EO(692),
      dO = EO(2138);
    const BO = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let HO = null;

    function QO() {
      return HO ??= async function() {
        await (0, LO.e)(BO, {}, !1);
        for (let OO = 0; OO < 50 && !window.$msstart; OO++) await (0, nO.I)(100)
      }(), HO
    }
    class hO {
      constructor() {}
      static async setup() {
        if (null !== (0, dO.c)()) return new hO;
        try {
          await Promise.race([QO(), (0, nO.I)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (OO) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", OO), null
        }
        return window.$msstart ? new hO : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const OO = (0, dO.c)();
        if (null !== OO) return OO;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, nO.I)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (yO) {
          return "USER_NOT_CONSENTED" !== (null === yO || void 0 === yO ? void 0 : yO.code) && console.error("Failed to get the signed-in MSN Play player:", yO), null
        }
      }
      async signIn() {
        var OO;
        return null !== (OO = (0, dO.c)()) && void 0 !== OO ? OO : await window.$msstart.signInAsync()
      }
    }
    const VO = 20,
      tO = {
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
      gO = {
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
    class wO extends kO.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await QO(), new wO
      }
      playVideoAd(OO, yO) {
        this.playVideoOrRewarded("video", OO, OO)
      }
      playRewarded(OO, yO) {
        this.playVideoOrRewarded("rewarded", OO, yO)
      }
      canShowBloxdAd(OO) {
        for (const yO in gO)
          if (OO.adId in gO[yO]) return !1;
        return !0
      }
      async renderBanner(OO) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,zO.e)(OO)}: msn placement is already showing so not requesting`);
        const yO = gO[OO.adType][OO.adId];
        if ((0, nO.C)(yO)) return void console.warn(`AD ${(0,zO.e)(OO)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const EO = [];
        for (const kO of yO)
          for (const OO of tO[kO])
            if (OO.width <= window.innerWidth - 40 && OO.height <= window.innerHeight - 40) {
              const yO = {
                placement: kO,
                width: OO.width,
                height: OO.height
              };
              if (!EO.some((OO => DO(yO, OO)))) {
                EO.push(yO);
                break
              }
            } if (EO.length > 0) {
          console.log(`AD ${(0,zO.e)(OO)}: Attempting to show msn units: `, EO);
          const yO = EO.map((OO => `${OO.placement}:${OO.width}x${OO.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, zO.e)(OO),
            renderPromise: window.$msstart.showDisplayAdsAsync(yO).then((() => {
              console.log(`AD ${(0,zO.e)(OO)}: Successfully request msn banner ad`)
            })).catch((yO => {
              console.log(`AD ${(0,zO.e)(OO)}: Error while requesting msn banner ad`, yO)
            }))
          }
        } else console.warn(`AD ${(0,zO.e)(OO)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(OO) {
        null !== this.currentlyShowingBannerPlacement && (0, zO.e)(OO) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,zO.e)(OO)}: Attempting to clear msn banner ads for banner`, OO), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (OO) {
          console.log("AD: Error while clearing all msn banner ads", OO)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(OO, yO, EO) {
        const kO = yO => {
          console.error(`AD: Error while playing MSN ${OO} ad: `, yO), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), EO()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const EO = async () => {
            try {
              const EO = await window.$msstart.loadAdsAsync("rewarded" === OO),
                kO = await window.$msstart.showAdsAsync(EO.instanceId);
              this.clearAllBannerAds(), await kO.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), yO()
            } catch (EO) {
              kO(EO)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), EO()
        } else kO(`AD: Can't play MSN ${OO} ad because sdk is not loaded`)
      }
    }

    function bO(OO) {
      let yO, EO;
      switch (OO.placement) {
        case "top":
          yO = (window.innerWidth - OO.width) / 2, EO = VO;
          break;
        case "right":
          yO = window.innerWidth - OO.width - VO, EO = window.innerHeight / 2 - OO.height / 2 - 10;
          break;
        case "left":
          yO = VO, EO = window.innerHeight / 2 - OO.height / 2 - 10
      }
      return {
        x1: yO,
        y1: EO,
        x2: yO + OO.width,
        y2: EO + OO.height
      }
    }

    function DO(OO, yO) {
      const EO = bO(OO),
        kO = bO(yO);
      return !(EO.x2 <= kO.x1 || kO.x2 <= EO.x1 || EO.y2 <= kO.y1 || kO.y2 <= EO.y1)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);