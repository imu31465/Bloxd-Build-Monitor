export const id = 190;
export const ids = [190];
export const modules = {
  9175: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      GameDistributionSdkAdaptor: () => vx
    });
    var Kx = Hx(1639),
      rx = Hx(1369);
    class vx extends Kx.d {
      constructor(xx) {
        super(), this.setOnEndCb = xx, this.name = "gamedistribution"
      }
      static async setup() {
        let xx;
        let Ex;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Hx => {
            const Kx = () => {
              Ex && (window.adCompleteSoResume(), Ex = !1), xx && (xx(), xx = null)
            };
            switch (Hx.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), Ex = !1, xx ? (xx(), xx = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), Ex = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), Kx();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), Kx();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), Kx();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Hx)
            }
          }
        }, await (0, rx.d)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new vx((Ex => {
          xx = Ex
        }))
      }
      playVideoAd(xx, Ex) {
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