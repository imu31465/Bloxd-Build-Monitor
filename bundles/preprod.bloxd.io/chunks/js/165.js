export const id = 165;
export const ids = [165];
export const modules = {
  7968: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      BloxdMsnAccountSdk: () => cC,
      MsnSdkAdaptor: () => rC
    });
    var oC = lC(1532),
      aC = lC(1290),
      PC = lC(5014),
      AC = lC(702),
      KC = lC(1988);
    const LC = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let vC = null;

    function bC() {
      return vC ??= async function() {
        await (0, aC.b)(LC, {}, !1);
        for (let CC = 0; CC < 50 && !window.$msstart; CC++) await (0, AC.Y)(100)
      }(), vC
    }
    class cC {
      constructor() {}
      static async setup() {
        if (null !== (0, KC.c)()) return new cC;
        try {
          await Promise.race([bC(), (0, AC.Y)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (CC) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", CC), null
        }
        return window.$msstart ? new cC : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const CC = (0, KC.c)();
        if (null !== CC) return CC;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, AC.Y)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (DC) {
          return "USER_NOT_CONSENTED" !== (null === DC || void 0 === DC ? void 0 : DC.code) && console.error("Failed to get the signed-in MSN Play player:", DC), null
        }
      }
      async signIn() {
        var CC;
        return null !== (CC = (0, KC.c)()) && void 0 !== CC ? CC : await window.$msstart.signInAsync()
      }
    }
    const hC = 20,
      kC = {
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
      QC = {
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
    class rC extends oC.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await bC(), new rC
      }
      playVideoAd(CC, DC) {
        this.playVideoOrRewarded("video", CC, CC)
      }
      playRewarded(CC, DC) {
        this.playVideoOrRewarded("rewarded", CC, DC)
      }
      canShowBloxdAd(CC) {
        for (const DC in QC)
          if (CC.adId in QC[DC]) return !1;
        return !0
      }
      async renderBanner(CC) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,PC.b)(CC)}: msn placement is already showing so not requesting`);
        const DC = QC[CC.adType][CC.adId];
        if ((0, AC.O)(DC)) return void console.warn(`AD ${(0,PC.b)(CC)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const lC = [];
        for (const oC of DC)
          for (const CC of kC[oC])
            if (CC.width <= window.innerWidth - 40 && CC.height <= window.innerHeight - 40) {
              const DC = {
                placement: oC,
                width: CC.width,
                height: CC.height
              };
              if (!lC.some((CC => iC(DC, CC)))) {
                lC.push(DC);
                break
              }
            } if (lC.length > 0) {
          console.log(`AD ${(0,PC.b)(CC)}: Attempting to show msn units: `, lC);
          const DC = lC.map((CC => `${CC.placement}:${CC.width}x${CC.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, PC.b)(CC),
            renderPromise: window.$msstart.showDisplayAdsAsync(DC).then((() => {
              console.log(`AD ${(0,PC.b)(CC)}: Successfully request msn banner ad`)
            })).catch((DC => {
              console.log(`AD ${(0,PC.b)(CC)}: Error while requesting msn banner ad`, DC)
            }))
          }
        } else console.warn(`AD ${(0,PC.b)(CC)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(CC) {
        null !== this.currentlyShowingBannerPlacement && (0, PC.b)(CC) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,PC.b)(CC)}: Attempting to clear msn banner ads for banner`, CC), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (CC) {
          console.log("AD: Error while clearing all msn banner ads", CC)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(CC, DC, lC) {
        const oC = DC => {
          console.error(`AD: Error while playing MSN ${CC} ad: `, DC), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), lC()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${CC} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const lC = async () => {
            try {
              const lC = await window.$msstart.loadAdsAsync("rewarded" === CC),
                oC = await window.$msstart.showAdsAsync(lC.instanceId);
              this.clearAllBannerAds(), await oC.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${CC} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), DC()
            } catch (lC) {
              oC(lC)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), lC()
        } else oC(`AD: Can't play MSN ${CC} ad because sdk is not loaded`)
      }
    }

    function yC(CC) {
      let DC, lC;
      switch (CC.placement) {
        case "top":
          DC = (window.innerWidth - CC.width) / 2, lC = hC;
          break;
        case "right":
          DC = window.innerWidth - CC.width - hC, lC = window.innerHeight / 2 - CC.height / 2 - 10;
          break;
        case "left":
          DC = hC, lC = window.innerHeight / 2 - CC.height / 2 - 10
      }
      return {
        x1: DC,
        y1: lC,
        x2: DC + CC.width,
        y2: lC + CC.height
      }
    }

    function iC(CC, DC) {
      const lC = yC(CC),
        oC = yC(DC);
      return !(lC.x2 <= oC.x1 || oC.x2 <= lC.x1 || lC.y2 <= oC.y1 || oC.y2 <= lC.y1)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);