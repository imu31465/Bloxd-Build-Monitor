export const id = 212;
export const ids = [212];
export const modules = {
  10204: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      BloxdMsnAccountSdk: () => LO,
      MsnSdkAdaptor: () => PO
    });
    var TO = MO(1774),
      SO = MO(1476),
      HO = MO(6457),
      IO = MO(675),
      uO = MO(2318);
    const kO = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let aO = null;

    function QO() {
      return aO ??= async function() {
        await (0, SO.c)(kO, {}, !1);
        for (let OO = 0; OO < 50 && !window.$msstart; OO++) await (0, IO.G)(100)
      }(), aO
    }
    class LO {
      constructor() {}
      static async setup() {
        if (null !== (0, uO.c)()) return new LO;
        try {
          await Promise.race([QO(), (0, IO.G)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (OO) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", OO), null
        }
        return window.$msstart ? new LO : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const OO = (0, uO.c)();
        if (null !== OO) return OO;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, IO.G)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (DO) {
          return "USER_NOT_CONSENTED" !== (null === DO || void 0 === DO ? void 0 : DO.code) && console.error("Failed to get the signed-in MSN Play player:", DO), null
        }
      }
      async signIn() {
        var OO;
        return null !== (OO = (0, uO.c)()) && void 0 !== OO ? OO : await window.$msstart.signInAsync()
      }
      async iap() {
        var OO;
        await QO();
        const DO = null === (OO = window.$msstart) || void 0 === OO ? void 0 : OO.iap;
        if (void 0 === DO) throw new Error("MSN Play's SDK has no in-app purchases");
        return DO
      }
    }
    const gO = 20,
      zO = {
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
      EO = {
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
    class PO extends TO.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await QO(), new PO
      }
      playVideoAd(OO, DO) {
        this.playVideoOrRewarded("video", OO, OO)
      }
      playRewarded(OO, DO) {
        this.playVideoOrRewarded("rewarded", OO, DO)
      }
      canShowBloxdAd(OO) {
        for (const DO in EO)
          if (OO.adId in EO[DO]) return !1;
        return !0
      }
      async renderBanner(OO) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,HO.c)(OO)}: msn placement is already showing so not requesting`);
        const DO = EO[OO.adType][OO.adId];
        if ((0, IO.B)(DO)) return void console.warn(`AD ${(0,HO.c)(OO)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const MO = [];
        for (const TO of DO)
          for (const OO of zO[TO])
            if (OO.width <= window.innerWidth - 40 && OO.height <= window.innerHeight - 40) {
              const DO = {
                placement: TO,
                width: OO.width,
                height: OO.height
              };
              if (!MO.some((OO => XO(DO, OO)))) {
                MO.push(DO);
                break
              }
            } if (MO.length > 0) {
          console.log(`AD ${(0,HO.c)(OO)}: Attempting to show msn units: `, MO);
          const DO = MO.map((OO => `${OO.placement}:${OO.width}x${OO.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, HO.c)(OO),
            renderPromise: window.$msstart.showDisplayAdsAsync(DO).then((() => {
              console.log(`AD ${(0,HO.c)(OO)}: Successfully request msn banner ad`)
            })).catch((DO => {
              console.log(`AD ${(0,HO.c)(OO)}: Error while requesting msn banner ad`, DO)
            }))
          }
        } else console.warn(`AD ${(0,HO.c)(OO)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(OO) {
        null !== this.currentlyShowingBannerPlacement && (0, HO.c)(OO) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,HO.c)(OO)}: Attempting to clear msn banner ads for banner`, OO), await this.clearAllBannerAds())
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
      playVideoOrRewarded(OO, DO, MO) {
        const TO = DO => {
          console.error(`AD: Error while playing MSN ${OO} ad: `, DO), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), MO()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const MO = async () => {
            try {
              const MO = await window.$msstart.loadAdsAsync("rewarded" === OO),
                TO = await window.$msstart.showAdsAsync(MO.instanceId);
              this.clearAllBannerAds(), await TO.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), DO()
            } catch (MO) {
              TO(MO)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), MO()
        } else TO(`AD: Can't play MSN ${OO} ad because sdk is not loaded`)
      }
    }

    function xO(OO) {
      let DO, MO;
      switch (OO.placement) {
        case "top":
          DO = (window.innerWidth - OO.width) / 2, MO = gO;
          break;
        case "right":
          DO = window.innerWidth - OO.width - gO, MO = window.innerHeight / 2 - OO.height / 2 - 10;
          break;
        case "left":
          DO = gO, MO = window.innerHeight / 2 - OO.height / 2 - 10
      }
      return {
        x1: DO,
        y1: MO,
        x2: DO + OO.width,
        y2: MO + OO.height
      }
    }

    function XO(OO, DO) {
      const MO = xO(OO),
        TO = xO(DO);
      return !(MO.x2 <= TO.x1 || TO.x2 <= MO.x1 || MO.y2 <= TO.y1 || TO.y2 <= MO.y1)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);