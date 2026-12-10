export const id = 173;
export const ids = [173];
export const modules = {
  9195: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      BloxdMsnAccountSdk: () => rN,
      MsnSdkAdaptor: () => jN
    });
    var tN = eN(1641),
      ON = eN(1416),
      VN = eN(6004),
      uN = eN(742),
      KN = eN(2137);
    const HN = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let FN = null;

    function fN() {
      return FN ??= async function() {
        await (0, ON.e)(HN, {}, !1);
        for (let NN = 0; NN < 50 && !window.$msstart; NN++) await (0, uN.P)(100)
      }(), FN
    }
    class rN {
      constructor() {}
      static async setup() {
        if (null !== (0, KN.e)()) return new rN;
        try {
          await Promise.race([fN(), (0, uN.P)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (NN) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", NN), null
        }
        return window.$msstart ? new rN : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const NN = (0, KN.e)();
        if (null !== NN) return NN;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, uN.P)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (nN) {
          return "USER_NOT_CONSENTED" !== (null === nN || void 0 === nN ? void 0 : nN.code) && console.error("Failed to get the signed-in MSN Play player:", nN), null
        }
      }
      async signIn() {
        var NN;
        return null !== (NN = (0, KN.e)()) && void 0 !== NN ? NN : await window.$msstart.signInAsync()
      }
    }
    const dN = 20,
      LN = {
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
      BN = {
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
    class jN extends tN.d {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await fN(), new jN
      }
      playVideoAd(NN, nN) {
        this.playVideoOrRewarded("video", NN, NN)
      }
      playRewarded(NN, nN) {
        this.playVideoOrRewarded("rewarded", NN, nN)
      }
      canShowBloxdAd(NN) {
        for (const nN in BN)
          if (NN.adId in BN[nN]) return !1;
        return !0
      }
      async renderBanner(NN) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,VN.b)(NN)}: msn placement is already showing so not requesting`);
        const nN = BN[NN.adType][NN.adId];
        if ((0, uN.G)(nN)) return void console.warn(`AD ${(0,VN.b)(NN)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const eN = [];
        for (const tN of nN)
          for (const NN of LN[tN])
            if (NN.width <= window.innerWidth - 40 && NN.height <= window.innerHeight - 40) {
              const nN = {
                placement: tN,
                width: NN.width,
                height: NN.height
              };
              if (!eN.some((NN => hN(nN, NN)))) {
                eN.push(nN);
                break
              }
            } if (eN.length > 0) {
          console.log(`AD ${(0,VN.b)(NN)}: Attempting to show msn units: `, eN);
          const nN = eN.map((NN => `${NN.placement}:${NN.width}x${NN.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, VN.b)(NN),
            renderPromise: window.$msstart.showDisplayAdsAsync(nN).then((() => {
              console.log(`AD ${(0,VN.b)(NN)}: Successfully request msn banner ad`)
            })).catch((nN => {
              console.log(`AD ${(0,VN.b)(NN)}: Error while requesting msn banner ad`, nN)
            }))
          }
        } else console.warn(`AD ${(0,VN.b)(NN)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(NN) {
        null !== this.currentlyShowingBannerPlacement && (0, VN.b)(NN) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,VN.b)(NN)}: Attempting to clear msn banner ads for banner`, NN), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (NN) {
          console.log("AD: Error while clearing all msn banner ads", NN)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(NN, nN, eN) {
        const tN = nN => {
          console.error(`AD: Error while playing MSN ${NN} ad: `, nN), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), eN()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${NN} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const eN = async () => {
            try {
              const eN = await window.$msstart.loadAdsAsync("rewarded" === NN),
                tN = await window.$msstart.showAdsAsync(eN.instanceId);
              this.clearAllBannerAds(), await tN.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${NN} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), nN()
            } catch (eN) {
              tN(eN)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), eN()
        } else tN(`AD: Can't play MSN ${NN} ad because sdk is not loaded`)
      }
    }

    function TN(NN) {
      let nN, eN;
      switch (NN.placement) {
        case "top":
          nN = (window.innerWidth - NN.width) / 2, eN = dN;
          break;
        case "right":
          nN = window.innerWidth - NN.width - dN, eN = window.innerHeight / 2 - NN.height / 2 - 10;
          break;
        case "left":
          nN = dN, eN = window.innerHeight / 2 - NN.height / 2 - 10
      }
      return {
        x1: nN,
        y1: eN,
        x2: nN + NN.width,
        y2: eN + NN.height
      }
    }

    function hN(NN, nN) {
      const eN = TN(NN),
        tN = TN(nN);
      return !(eN.x2 <= tN.x1 || tN.x2 <= eN.x1 || eN.y2 <= tN.y1 || tN.y2 <= eN.y1)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);