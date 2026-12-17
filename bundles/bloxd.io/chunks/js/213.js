export const id = 213;
export const ids = [213];
export const modules = {
  10550: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      GameDistributionSdkAdaptor: () => OU
    });
    var nU = eU(1818),
      FU = eU(1507);
    class OU extends nU.c {
      constructor(UU) {
        super(), this.setOnEndCb = UU, this.name = "gamedistribution"
      }
      static async setup() {
        let UU;
        let jU;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: eU => {
            const nU = () => {
              jU && (window.adCompleteSoResume(), jU = !1), UU && (UU(), UU = null)
            };
            switch (eU.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), jU = !1, UU ? (UU(), UU = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), jU = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), nU();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), nU();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), nU();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(eU)
            }
          }
        }, await (0, FU.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new OU((jU => {
          UU = jU
        }))
      }
      playVideoAd(UU, jU) {
        this.setOnEndCb(UU), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(UU) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(UU.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, UU.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: UU.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((UU => console.info(UU)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);