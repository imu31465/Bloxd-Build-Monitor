export const id = 213;
export const ids = [213];
export const modules = {
  10388: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      GameDistributionSdkAdaptor: () => ye
    });
    var Me = Ne(1811),
      qe = Ne(1515);
    class ye extends Me.e {
      constructor(ee) {
        super(), this.setOnEndCb = ee, this.name = "gamedistribution"
      }
      static async setup() {
        let ee;
        let Pe;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Ne => {
            const Me = () => {
              Pe && (window.adCompleteSoResume(), Pe = !1), ee && (ee(), ee = null)
            };
            switch (Ne.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), Pe = !1, ee ? (ee(), ee = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), Pe = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), Me();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), Me();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), Me();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Ne)
            }
          }
        }, await (0, qe.d)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new ye((Pe => {
          ee = Pe
        }))
      }
      playVideoAd(ee, Pe) {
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