export const id = 192;
export const ids = [192];
export const modules = {
  9583: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      BloxdMsnAccountSdk: () => ZY,
      MsnSdkAdaptor: () => FY
    });
    var lY = bY(1763),
      HY = bY(1497),
      vY = bY(6159),
      qY = bY(739),
      BY = bY(2282);
    const VY = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let yY = null;

    function pY() {
      return yY ??= async function() {
        await (0, HY.d)(VY, {}, !1);
        for (let YY = 0; YY < 50 && !window.$msstart; YY++) await (0, qY.M)(100)
      }(), yY
    }
    class ZY {
      constructor() {}
      static async setup() {
        if (null !== (0, BY.e)()) return new ZY;
        try {
          await Promise.race([pY(), (0, qY.M)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (YY) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", YY), null
        }
        return window.$msstart ? new ZY : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const YY = (0, BY.e)();
        if (null !== YY) return YY;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, qY.M)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (QY) {
          return "USER_NOT_CONSENTED" !== (null === QY || void 0 === QY ? void 0 : QY.code) && console.error("Failed to get the signed-in MSN Play player:", QY), null
        }
      }
      async signIn() {
        var YY;
        return null !== (YY = (0, BY.e)()) && void 0 !== YY ? YY : await window.$msstart.signInAsync()
      }
    }
    const fY = 20,
      CY = {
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
      oY = {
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
    class FY extends lY.b {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await pY(), new FY
      }
      playVideoAd(YY, QY) {
        this.playVideoOrRewarded("video", YY, YY)
      }
      playRewarded(YY, QY) {
        this.playVideoOrRewarded("rewarded", YY, QY)
      }
      canShowBloxdAd(YY) {
        for (const QY in oY)
          if (YY.adId in oY[QY]) return !1;
        return !0
      }
      async renderBanner(YY) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,vY.b)(YY)}: msn placement is already showing so not requesting`);
        const QY = oY[YY.adType][YY.adId];
        if ((0, qY.E)(QY)) return void console.warn(`AD ${(0,vY.b)(YY)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const bY = [];
        for (const lY of QY)
          for (const YY of CY[lY])
            if (YY.width <= window.innerWidth - 40 && YY.height <= window.innerHeight - 40) {
              const QY = {
                placement: lY,
                width: YY.width,
                height: YY.height
              };
              if (!bY.some((YY => KY(QY, YY)))) {
                bY.push(QY);
                break
              }
            } if (bY.length > 0) {
          console.log(`AD ${(0,vY.b)(YY)}: Attempting to show msn units: `, bY);
          const QY = bY.map((YY => `${YY.placement}:${YY.width}x${YY.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, vY.b)(YY),
            renderPromise: window.$msstart.showDisplayAdsAsync(QY).then((() => {
              console.log(`AD ${(0,vY.b)(YY)}: Successfully request msn banner ad`)
            })).catch((QY => {
              console.log(`AD ${(0,vY.b)(YY)}: Error while requesting msn banner ad`, QY)
            }))
          }
        } else console.warn(`AD ${(0,vY.b)(YY)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(YY) {
        null !== this.currentlyShowingBannerPlacement && (0, vY.b)(YY) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,vY.b)(YY)}: Attempting to clear msn banner ads for banner`, YY), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (YY) {
          console.log("AD: Error while clearing all msn banner ads", YY)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(YY, QY, bY) {
        const lY = QY => {
          console.error(`AD: Error while playing MSN ${YY} ad: `, QY), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), bY()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${YY} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const bY = async () => {
            try {
              const bY = await window.$msstart.loadAdsAsync("rewarded" === YY),
                lY = await window.$msstart.showAdsAsync(bY.instanceId);
              this.clearAllBannerAds(), await lY.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${YY} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), QY()
            } catch (bY) {
              lY(bY)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), bY()
        } else lY(`AD: Can't play MSN ${YY} ad because sdk is not loaded`)
      }
    }

    function xY(YY) {
      let QY, bY;
      switch (YY.placement) {
        case "top":
          QY = (window.innerWidth - YY.width) / 2, bY = fY;
          break;
        case "right":
          QY = window.innerWidth - YY.width - fY, bY = window.innerHeight / 2 - YY.height / 2 - 10;
          break;
        case "left":
          QY = fY, bY = window.innerHeight / 2 - YY.height / 2 - 10
      }
      return {
        x1: QY,
        y1: bY,
        x2: QY + YY.width,
        y2: bY + YY.height
      }
    }

    function KY(YY, QY) {
      const bY = xY(YY),
        lY = xY(QY);
      return !(bY.x2 <= lY.x1 || lY.x2 <= bY.x1 || bY.y2 <= lY.y1 || lY.y2 <= bY.y1)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);