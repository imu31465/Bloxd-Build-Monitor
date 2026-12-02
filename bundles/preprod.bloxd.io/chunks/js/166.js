export const id = 166;
export const ids = [166];
export const modules = {
  8194: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      BloxdMsnAccountSdk: () => cV,
      MsnSdkAdaptor: () => TV
    });
    var tV = PV(1553),
      pV = PV(1319),
      fV = PV(5314),
      IV = PV(674),
      SV = PV(2045);
    const gV = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let jV = null;

    function ZV() {
      return jV ??= async function() {
        await (0, pV.e)(gV, {}, !1);
        for (let VV = 0; VV < 50 && !window.$msstart; VV++) await (0, IV.U)(100)
      }(), jV
    }
    class cV {
      constructor() {}
      static async setup() {
        if (null !== (0, SV.e)()) return new cV;
        try {
          await Promise.race([ZV(), (0, IV.U)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (VV) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", VV), null
        }
        return window.$msstart ? new cV : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const VV = (0, SV.e)();
        if (null !== VV) return VV;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, IV.U)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (XV) {
          return "USER_NOT_CONSENTED" !== (null === XV || void 0 === XV ? void 0 : XV.code) && console.error("Failed to get the signed-in MSN Play player:", XV), null
        }
      }
      async signIn() {
        var VV;
        return null !== (VV = (0, SV.e)()) && void 0 !== VV ? VV : await window.$msstart.signInAsync()
      }
    }
    const bV = 20,
      kV = {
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
      LV = {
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
    class TV extends tV.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await ZV(), new TV
      }
      playVideoAd(VV, XV) {
        this.playVideoOrRewarded("video", VV, VV)
      }
      playRewarded(VV, XV) {
        this.playVideoOrRewarded("rewarded", VV, XV)
      }
      canShowBloxdAd(VV) {
        for (const XV in LV)
          if (VV.adId in LV[XV]) return !1;
        return !0
      }
      async renderBanner(VV) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,fV.d)(VV)}: msn placement is already showing so not requesting`);
        const XV = LV[VV.adType][VV.adId];
        if ((0, IV.K)(XV)) return void console.warn(`AD ${(0,fV.d)(VV)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const PV = [];
        for (const tV of XV)
          for (const VV of kV[tV])
            if (VV.width <= window.innerWidth - 40 && VV.height <= window.innerHeight - 40) {
              const XV = {
                placement: tV,
                width: VV.width,
                height: VV.height
              };
              if (!PV.some((VV => nV(XV, VV)))) {
                PV.push(XV);
                break
              }
            } if (PV.length > 0) {
          console.log(`AD ${(0,fV.d)(VV)}: Attempting to show msn units: `, PV);
          const XV = PV.map((VV => `${VV.placement}:${VV.width}x${VV.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, fV.d)(VV),
            renderPromise: window.$msstart.showDisplayAdsAsync(XV).then((() => {
              console.log(`AD ${(0,fV.d)(VV)}: Successfully request msn banner ad`)
            })).catch((XV => {
              console.log(`AD ${(0,fV.d)(VV)}: Error while requesting msn banner ad`, XV)
            }))
          }
        } else console.warn(`AD ${(0,fV.d)(VV)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(VV) {
        null !== this.currentlyShowingBannerPlacement && (0, fV.d)(VV) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,fV.d)(VV)}: Attempting to clear msn banner ads for banner`, VV), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (VV) {
          console.log("AD: Error while clearing all msn banner ads", VV)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(VV, XV, PV) {
        const tV = XV => {
          console.error(`AD: Error while playing MSN ${VV} ad: `, XV), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), PV()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${VV} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const PV = async () => {
            try {
              const PV = await window.$msstart.loadAdsAsync("rewarded" === VV),
                tV = await window.$msstart.showAdsAsync(PV.instanceId);
              this.clearAllBannerAds(), await tV.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${VV} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), XV()
            } catch (PV) {
              tV(PV)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), PV()
        } else tV(`AD: Can't play MSN ${VV} ad because sdk is not loaded`)
      }
    }

    function wV(VV) {
      let XV, PV;
      switch (VV.placement) {
        case "top":
          XV = (window.innerWidth - VV.width) / 2, PV = bV;
          break;
        case "right":
          XV = window.innerWidth - VV.width - bV, PV = window.innerHeight / 2 - VV.height / 2 - 10;
          break;
        case "left":
          XV = bV, PV = window.innerHeight / 2 - VV.height / 2 - 10
      }
      return {
        x1: XV,
        y1: PV,
        x2: XV + VV.width,
        y2: PV + VV.height
      }
    }

    function nV(VV, XV) {
      const PV = wV(VV),
        tV = wV(XV);
      return !(PV.x2 <= tV.x1 || tV.x2 <= PV.x1 || PV.y2 <= tV.y1 || tV.y2 <= PV.y1)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);