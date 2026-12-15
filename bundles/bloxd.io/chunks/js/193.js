export const id = 193;
export const ids = [193];
export const modules = {
  9321: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      GameDistributionSdkAdaptor: () => zO
    });
    var kO = EO(1608),
      LO = EO(1339);
    class zO extends kO.c {
      constructor(OO) {
        super(), this.setOnEndCb = OO, this.name = "gamedistribution"
      }
      static async setup() {
        let OO;
        let yO;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: EO => {
            const kO = () => {
              yO && (window.adCompleteSoResume(), yO = !1), OO && (OO(), OO = null)
            };
            switch (EO.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), yO = !1, OO ? (OO(), OO = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), yO = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), kO();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), kO();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), kO();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(EO)
            }
          }
        }, await (0, LO.e)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new zO((yO => {
          OO = yO
        }))
      }
      playVideoAd(OO, yO) {
        this.setOnEndCb(OO), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(OO) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(OO.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, OO.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: OO.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((OO => console.info(OO)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);