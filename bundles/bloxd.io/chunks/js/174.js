export const id = 174;
export const ids = [174];
export const modules = {
  8754: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      BloxdMsnAccountSdk: () => Ke,
      MsnSdkAdaptor: () => fe
    });
    var le = je(1622),
      Me = je(1384),
      ae = je(5636),
      Re = je(735),
      ne = je(2104);
    const Ye = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
    let re = null;

    function oe() {
      return re ??= async function() {
        await (0, Me.e)(Ye, {}, !1);
        for (let ee = 0; ee < 50 && !window.$msstart; ee++) await (0, Re.P)(100)
      }(), re
    }
    class Ke {
      constructor() {}
      static async setup() {
        if (null !== (0, ne.e)()) return new Ke;
        try {
          await Promise.race([oe(), (0, Re.P)(1e4).then((() => {
            throw new Error("Not loaded after 10000ms")
          }))])
        } catch (ee) {
          return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ee), null
        }
        return window.$msstart ? new Ke : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
      }
      async getSignedInUser() {
        const ee = (0, ne.e)();
        if (null !== ee) return ee;
        try {
          return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Re.P)(1e4).then((() => {
            throw new Error("No answer after 10000ms")
          }))])
        } catch (Qe) {
          return "USER_NOT_CONSENTED" !== (null === Qe || void 0 === Qe ? void 0 : Qe.code) && console.error("Failed to get the signed-in MSN Play player:", Qe), null
        }
      }
      async signIn() {
        var ee;
        return null !== (ee = (0, ne.e)()) && void 0 !== ee ? ee : await window.$msstart.signInAsync()
      }
    }
    const ie = 20,
      Ae = {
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
      we = {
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
    class fe extends le.c {
      constructor() {
        super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
      }
      static async setup() {
        return await oe(), new fe
      }
      playVideoAd(ee, Qe) {
        this.playVideoOrRewarded("video", ee, ee)
      }
      playRewarded(ee, Qe) {
        this.playVideoOrRewarded("rewarded", ee, Qe)
      }
      canShowBloxdAd(ee) {
        for (const Qe in we)
          if (ee.adId in we[Qe]) return !1;
        return !0
      }
      async renderBanner(ee) {
        if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,ae.d)(ee)}: msn placement is already showing so not requesting`);
        const Qe = we[ee.adType][ee.adId];
        if ((0, Re.F)(Qe)) return void console.warn(`AD ${(0,ae.d)(ee)}: no msn placement is configured for this bloxd placement so not showing any ad`);
        const je = [];
        for (const le of Qe)
          for (const ee of Ae[le])
            if (ee.width <= window.innerWidth - 40 && ee.height <= window.innerHeight - 40) {
              const Qe = {
                placement: le,
                width: ee.width,
                height: ee.height
              };
              if (!je.some((ee => Pe(Qe, ee)))) {
                je.push(Qe);
                break
              }
            } if (je.length > 0) {
          console.log(`AD ${(0,ae.d)(ee)}: Attempting to show msn units: `, je);
          const Qe = je.map((ee => `${ee.placement}:${ee.width}x${ee.height}`));
          this.currentlyShowingBannerPlacement = {
            placementId: (0, ae.d)(ee),
            renderPromise: window.$msstart.showDisplayAdsAsync(Qe).then((() => {
              console.log(`AD ${(0,ae.d)(ee)}: Successfully request msn banner ad`)
            })).catch((Qe => {
              console.log(`AD ${(0,ae.d)(ee)}: Error while requesting msn banner ad`, Qe)
            }))
          }
        } else console.warn(`AD ${(0,ae.d)(ee)}: couldn't find an msn unit that fit screen size`)
      }
      async clearBanner(ee) {
        null !== this.currentlyShowingBannerPlacement && (0, ae.d)(ee) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,ae.d)(ee)}: Attempting to clear msn banner ads for banner`, ee), await this.clearAllBannerAds())
      }
      async clearAllBannerAds() {
        try {
          if (this.isCurrentlyClearingAllBanners) return;
          this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
        } catch (ee) {
          console.log("AD: Error while clearing all msn banner ads", ee)
        } finally {
          this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
        }
      }
      playVideoOrRewarded(ee, Qe, je) {
        const le = Qe => {
          console.error(`AD: Error while playing MSN ${ee} ad: `, Qe), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), je()
        };
        if (window.$msstart) {
          console.log(`AD: Attempting to play MSN ${ee} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
          const je = async () => {
            try {
              const je = await window.$msstart.loadAdsAsync("rewarded" === ee),
                le = await window.$msstart.showAdsAsync(je.instanceId);
              this.clearAllBannerAds(), await le.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ee} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Qe()
            } catch (je) {
              le(je)
            }
          };
          window.adStartSoPause(null, {
            preventMovement: !0
          }), je()
        } else le(`AD: Can't play MSN ${ee} ad because sdk is not loaded`)
      }
    }

    function Ne(ee) {
      let Qe, je;
      switch (ee.placement) {
        case "top":
          Qe = (window.innerWidth - ee.width) / 2, je = ie;
          break;
        case "right":
          Qe = window.innerWidth - ee.width - ie, je = window.innerHeight / 2 - ee.height / 2 - 10;
          break;
        case "left":
          Qe = ie, je = window.innerHeight / 2 - ee.height / 2 - 10
      }
      return {
        x1: Qe,
        y1: je,
        x2: Qe + ee.width,
        y2: je + ee.height
      }
    }

    function Pe(ee, Qe) {
      const je = Ne(ee),
        le = Ne(Qe);
      return !(je.x2 <= le.x1 || le.x2 <= je.x1 || je.y2 <= le.y1 || le.y2 <= je.y1)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);