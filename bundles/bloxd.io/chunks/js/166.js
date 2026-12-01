export const id = 166;
export const ids = [166];
export const modules = {
  8047: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      GameDistributionSdkAdaptor: () => hx
    });
    var rx = Ox(1597),
      Kx = Ox(1342);
    class hx extends rx.b {
      constructor(xx) {
        super(), this.setOnEndCb = xx, this.name = "gamedistribution"
      }
      static async setup() {
        let xx;
        let Hx;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Ox => {
            const rx = () => {
              Hx && (window.adCompleteSoResume(), Hx = !1), xx && (xx(), xx = null)
            };
            switch (Ox.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), Hx = !1, xx ? (xx(), xx = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), Hx = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), rx();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), rx();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), rx();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Ox)
            }
          }
        }, await (0, Kx.e)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new hx((Hx => {
          xx = Hx
        }))
      }
      playVideoAd(xx, Hx) {
        this.setOnEndCb(xx), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(xx) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(xx.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, xx.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: xx.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((xx => console.info(xx)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);