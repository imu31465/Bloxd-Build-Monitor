export const id = 170;
export const ids = [170];
export const modules = {
  7914: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      GameDistributionSdkAdaptor: () => Ee
    });
    var Be = Pe(1548),
      fe = Pe(1333);
    class Ee extends Be.e {
      constructor(ee) {
        super(), this.setOnEndCb = ee, this.name = "gamedistribution"
      }
      static async setup() {
        let ee;
        let Me;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Pe => {
            const Be = () => {
              Me && (window.adCompleteSoResume(), Me = !1), ee && (ee(), ee = null)
            };
            switch (Pe.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), Me = !1, ee ? (ee(), ee = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), Me = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), Be();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), Be();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), Be();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Pe)
            }
          }
        }, await (0, fe.e)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Ee((Me => {
          ee = Me
        }))
      }
      playVideoAd(ee, Me) {
        this.setOnEndCb(ee), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(ee) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ee.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ee.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: ee.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ee => console.info(ee)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);