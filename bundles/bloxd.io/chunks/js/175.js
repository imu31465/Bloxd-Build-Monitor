export const id = 175;
export const ids = [175];
export const modules = {
  8819: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      GameDistributionSdkAdaptor: () => sP
    });
    var AP = RP(1635),
      fP = RP(1409);
    class sP extends AP.c {
      constructor(PP) {
        super(), this.setOnEndCb = PP, this.name = "gamedistribution"
      }
      static async setup() {
        let PP;
        let JP;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: RP => {
            const AP = () => {
              JP && (window.adCompleteSoResume(), JP = !1), PP && (PP(), PP = null)
            };
            switch (RP.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), JP = !1, PP ? (PP(), PP = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), JP = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), AP();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), AP();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), AP();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(RP)
            }
          }
        }, await (0, fP.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new sP((JP => {
          PP = JP
        }))
      }
      playVideoAd(PP, JP) {
        this.setOnEndCb(PP), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(PP) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(PP.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, PP.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: PP.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((PP => console.info(PP)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);