export const id = 174;
export const ids = [174];
export const modules = {
  8980: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      GameDistributionSdkAdaptor: () => cs
    });
    var us = Gs(1586),
      ns = Gs(1364);
    class cs extends us.e {
      constructor(ss) {
        super(), this.setOnEndCb = ss, this.name = "gamedistribution"
      }
      static async setup() {
        let ss;
        let ws;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Gs => {
            const us = () => {
              ws && (window.adCompleteSoResume(), ws = !1), ss && (ss(), ss = null)
            };
            switch (Gs.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), ws = !1, ss ? (ss(), ss = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), ws = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), us();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), us();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), us();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Gs)
            }
          }
        }, await (0, ns.d)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new cs((ws => {
          ss = ws
        }))
      }
      playVideoAd(ss, ws) {
        this.setOnEndCb(ss), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(ss) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ss.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ss.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: ss.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ss => console.info(ss)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);