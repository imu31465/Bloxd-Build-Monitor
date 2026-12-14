export const id = 193;
export const ids = [193];
export const modules = {
  9585: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      GameDistributionSdkAdaptor: () => vY
    });
    var lY = bY(1763),
      HY = bY(1497);
    class vY extends lY.b {
      constructor(YY) {
        super(), this.setOnEndCb = YY, this.name = "gamedistribution"
      }
      static async setup() {
        let YY;
        let QY;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: bY => {
            const lY = () => {
              QY && (window.adCompleteSoResume(), QY = !1), YY && (YY(), YY = null)
            };
            switch (bY.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), QY = !1, YY ? (YY(), YY = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), QY = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), lY();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), lY();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), lY();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(bY)
            }
          }
        }, await (0, HY.d)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new vY((QY => {
          YY = QY
        }))
      }
      playVideoAd(YY, QY) {
        this.setOnEndCb(YY), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(YY) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(YY.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, YY.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: YY.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((YY => console.info(YY)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);