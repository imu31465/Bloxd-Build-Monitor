export const id = 170;
export const ids = [170];
export const modules = {
  7805: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      GameDistributionSdkAdaptor: () => nJ
    });
    var eJ = cJ(1382),
      sJ = cJ(1191);
    class nJ extends eJ.e {
      constructor(JJ) {
        super(), this.setOnEndCb = JJ, this.name = "gamedistribution"
      }
      static async setup() {
        let JJ;
        let ZJ;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: cJ => {
            const eJ = () => {
              ZJ && (window.adCompleteSoResume(), ZJ = !1), JJ && (JJ(), JJ = null)
            };
            switch (cJ.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), ZJ = !1, JJ ? (JJ(), JJ = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), ZJ = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), eJ();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), eJ();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), eJ();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(cJ)
            }
          }
        }, await (0, sJ.c)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new nJ((ZJ => {
          JJ = ZJ
        }))
      }
      playVideoAd(JJ, ZJ) {
        this.setOnEndCb(JJ), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(JJ) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(JJ.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, JJ.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: JJ.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((JJ => console.info(JJ)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);