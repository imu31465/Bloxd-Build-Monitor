export const id = 205;
export const ids = [205];
export const modules = {
  9790: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      GameDistributionSdkAdaptor: () => uw
    });
    var Fw = Uw(1775),
      Dw = Uw(1512);
    class uw extends Fw.d {
      constructor(ww) {
        super(), this.setOnEndCb = ww, this.name = "gamedistribution"
      }
      static async setup() {
        let ww;
        let Pw;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Uw => {
            const Fw = () => {
              Pw && (window.adCompleteSoResume(), Pw = !1), ww && (ww(), ww = null)
            };
            switch (Uw.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), Pw = !1, ww ? (ww(), ww = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), Pw = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), Fw();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), Fw();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), Fw();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Uw)
            }
          }
        }, await (0, Dw.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new uw((Pw => {
          ww = Pw
        }))
      }
      playVideoAd(ww, Pw) {
        this.setOnEndCb(ww), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(ww) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ww.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ww.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: ww.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ww => console.info(ww)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);