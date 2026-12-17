export const id = 213;
export const ids = [213];
export const modules = {
  10207: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      GameDistributionSdkAdaptor: () => HO
    });
    var TO = MO(1774),
      SO = MO(1476);
    class HO extends TO.d {
      constructor(OO) {
        super(), this.setOnEndCb = OO, this.name = "gamedistribution"
      }
      static async setup() {
        let OO;
        let DO;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: MO => {
            const TO = () => {
              DO && (window.adCompleteSoResume(), DO = !1), OO && (OO(), OO = null)
            };
            switch (MO.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), DO = !1, OO ? (OO(), OO = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), DO = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), TO();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), TO();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), TO();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(MO)
            }
          }
        }, await (0, SO.c)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new HO((DO => {
          OO = DO
        }))
      }
      playVideoAd(OO, DO) {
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