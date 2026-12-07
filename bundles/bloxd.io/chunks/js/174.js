export const id = 174;
export const ids = [174];
export const modules = {
  8797: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      GameDistributionSdkAdaptor: () => Ux
    });
    var Zx = gx(1622),
      Px = gx(1412);
    class Ux extends Zx.d {
      constructor(xx) {
        super(), this.setOnEndCb = xx, this.name = "gamedistribution"
      }
      static async setup() {
        let xx;
        let px;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: gx => {
            const Zx = () => {
              px && (window.adCompleteSoResume(), px = !1), xx && (xx(), xx = null)
            };
            switch (gx.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), px = !1, xx ? (xx(), xx = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), px = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), Zx();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), Zx();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), Zx();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(gx)
            }
          }
        }, await (0, Px.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Ux((px => {
          xx = px
        }))
      }
      playVideoAd(xx, px) {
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