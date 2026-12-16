export const id = 205;
export const ids = [205];
export const modules = {
  10027: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      GameDistributionSdkAdaptor: () => mI
    });
    var pI = iI(1827),
      rI = iI(1553);
    class mI extends pI.e {
      constructor(II) {
        super(), this.setOnEndCb = II, this.name = "gamedistribution"
      }
      static async setup() {
        let II;
        let JI;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: iI => {
            const pI = () => {
              JI && (window.adCompleteSoResume(), JI = !1), II && (II(), II = null)
            };
            switch (iI.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), JI = !1, II ? (II(), II = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), JI = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), pI();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), pI();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), pI();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(iI)
            }
          }
        }, await (0, rI.d)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new mI((JI => {
          II = JI
        }))
      }
      playVideoAd(II, JI) {
        this.setOnEndCb(II), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(II) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(II.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, II.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: II.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((II => console.info(II)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);