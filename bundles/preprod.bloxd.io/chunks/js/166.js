export const id = 166;
export const ids = [166];
export const modules = {
  7971: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      GameDistributionSdkAdaptor: () => PC
    });
    var oC = lC(1532),
      aC = lC(1290);
    class PC extends oC.c {
      constructor(CC) {
        super(), this.setOnEndCb = CC, this.name = "gamedistribution"
      }
      static async setup() {
        let CC;
        let DC;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: lC => {
            const oC = () => {
              DC && (window.adCompleteSoResume(), DC = !1), CC && (CC(), CC = null)
            };
            switch (lC.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), DC = !1, CC ? (CC(), CC = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), DC = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), oC();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), oC();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), oC();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(lC)
            }
          }
        }, await (0, aC.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new PC((DC => {
          CC = DC
        }))
      }
      playVideoAd(CC, DC) {
        this.setOnEndCb(CC), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(CC) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(CC.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, CC.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: CC.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((CC => console.info(CC)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);