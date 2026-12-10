export const id = 174;
export const ids = [174];
export const modules = {
  9204: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      GameDistributionSdkAdaptor: () => VN
    });
    var tN = eN(1641),
      ON = eN(1416);
    class VN extends tN.d {
      constructor(NN) {
        super(), this.setOnEndCb = NN, this.name = "gamedistribution"
      }
      static async setup() {
        let NN;
        let nN;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: eN => {
            const tN = () => {
              nN && (window.adCompleteSoResume(), nN = !1), NN && (NN(), NN = null)
            };
            switch (eN.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), nN = !1, NN ? (NN(), NN = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), nN = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), tN();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), tN();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), tN();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(eN)
            }
          }
        }, await (0, ON.e)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new VN((nN => {
          NN = nN
        }))
      }
      playVideoAd(NN, nN) {
        this.setOnEndCb(NN), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(NN) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(NN.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, NN.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: NN.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((NN => console.info(NN)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);