export const id = 200;
export const ids = [200];
export const modules = {
  9644: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      GameDistributionSdkAdaptor: () => UD
    });
    var kD = FD(1717),
      sD = FD(1438);
    class UD extends kD.d {
      constructor(DD) {
        super(), this.setOnEndCb = DD, this.name = "gamedistribution"
      }
      static async setup() {
        let DD;
        let JD;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: FD => {
            const kD = () => {
              JD && (window.adCompleteSoResume(), JD = !1), DD && (DD(), DD = null)
            };
            switch (FD.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), JD = !1, DD ? (DD(), DD = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), JD = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), kD();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), kD();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), kD();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(FD)
            }
          }
        }, await (0, sD.d)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new UD((JD => {
          DD = JD
        }))
      }
      playVideoAd(DD, JD) {
        this.setOnEndCb(DD), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(DD) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(DD.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, DD.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: DD.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((DD => console.info(DD)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);