export const id = 204;
export const ids = [204];
export const modules = {
  10019: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      BloxdMsnAccountSdk: () => xI,
      MsnSdkAdaptor: () => DI
    });
    var pI = iI(1827),
      rI = iI(1553),
      mI = iI(6548),
      EI = iI(784),
      gI = iI(2400);
    const wI = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let MI = null;

    function uI() {
      return MI ??= async function() {
        await (0, rI.d)(wI, {}, !1);
        for (let II = 0; II < 50 && !window.$msstart; II++) await (0, EI.L)(100)
      }(), MI
    }
    class xI {
      constructor() {}
      static async setup() {
        if (null !== (0, gI.e)()) return new xI;
        try {
          await Promise.race([uI(), (0, EI.L)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (II) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", II), null
        }
        return window.$msstart ? new xI : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const II = (0, gI.e)();
        if (null !== II) return II;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, EI.L)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (JI) {
          return "USER_NOT_CONSENTED" !== (null === JI || void 0 === JI ? void 0 : JI.code) && console.error("Failed to get the signed-in MSN Play player:", JI), null
        }
      }
      async signIn() {
        var II;
        return null !== (II = (0, gI.e)()) && void 0 !== II ? II : await window.$msstart.signInAsync()
      }
      async iap() {
        var II;
        await uI();
        const JI = null === (II = window.$msstart) || void 0 === II ? void 0 : II.iap;
        if (void 0 === JI) throw new Error("MSN Play's SDK has no in-app purchases");
        return JI
      }
    }
    const kI = 20,
      eI = {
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
      PI = {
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
    class DI extends pI.e {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await uI(), new DI
      }
      playVideoAd(II, JI) {
        this.playVideoOrRewarded("video", II, II)
      }
      playRewarded(II, JI) {
        this.playVideoOrRewarded("rewarded", II, JI)
      }
      canShowBloxdAd(II) {
        for (const JI in PI)
          if (II.adId in PI[JI]) return !1;
        return !0
      }
      async renderBanner(II) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,mI.e)(II)}: msn placement is already showing so not requesting`);
        const JI = PI[II.adType][II.adId];
        if ((0, EI.G)(JI)) return void console.warn(`AD ${(0,mI.e)(II)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const iI = [];
        for (const pI of JI)
          for (const II of eI[pI])
            if (II.width <= window.innerWidth - 40 && II.height <= window.innerHeight - 40) {
              const JI = {
                placement: pI,
                width: II.width,
                height: II.height
              };
              if (!iI.some((II => XI(JI, II)))) {
                iI.push(JI);
                break
              }
            } if (iI.length > 0) {
          console.log(`AD ${(0,mI.e)(II)}: Attempting to show msn units: `, iI);
          const JI = iI.map((II => `${II.placement}:${II.width}x${II.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, mI.e)(II),
            renderPromise: window.$msstart.showDisplayAdsAsync(JI).then((() => {
              console.log(`AD ${(0,mI.e)(II)}: Successfully request msn banner ad`)
            })).catch((JI => {
              console.log(`AD ${(0,mI.e)(II)}: Error while requesting msn banner ad`, JI)
            }))
          }
        } else console.warn(`AD ${(0,mI.e)(II)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(II) {
        null !== this.currentlyShowingBannerPlacement && (0, mI.e)(II) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,mI.e)(II)}: Attempting to clear msn banner ads for banner`, II), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (II) {
          console.log("AD: Error while clearing all msn banner ads", II)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(II, JI, iI) {
        const pI = JI => {
          console.error(`AD: Error while playing MSN ${II} ad: `, JI), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), iI()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const iI = async () => {
            try {
              const iI = await window.$msstart.loadAdsAsync("rewarded" === II),
                pI = await window.$msstart.showAdsAsync(iI.instanceId);
              this.clearAllBannerAds(), await pI.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), JI()
            } catch (iI) {
              pI(iI)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), iI()
        } else pI(`AD: Can't play MSN ${II} ad because sdk is not loaded`)
      }
    }

    function LI(II) {
      let JI, iI;
      switch (II.placement) {
        case "top":
          JI = (window.innerWidth - II.width) / 2, iI = kI;
          break;
        case "right":
          JI = window.innerWidth - II.width - kI, iI = window.innerHeight / 2 - II.height / 2 - 10;
          break;
        case "left":
          JI = kI, iI = window.innerHeight / 2 - II.height / 2 - 10
      }
      return {
        x1: JI,
        y1: iI,
        x2: JI + II.width,
        y2: iI + II.height
      }
    }

    function XI(II, JI) {
      const iI = LI(II),
        pI = LI(JI);
      return !(iI.x2 <= pI.x1 || pI.x2 <= iI.x1 || iI.y2 <= pI.y1 || pI.y2 <= iI.y1)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);