export const id = 184;
export const ids = [184];
export const modules = {
  8888: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      GameDistributionSdkAdaptor: () => Lf
    });
    var bf = If(1626),
      ef = If(1351);
    class Lf extends bf.b {
      constructor(ff) {
        super(), this.setOnEndCb = ff, this.name = "gamedistribution"
      }
      static async setup() {
        let ff;
        let tf;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: If => {
            const bf = () => {
              tf && (window.adCompleteSoResume(), tf = !1), ff && (ff(), ff = null)
            };
            switch (If.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), tf = !1, ff ? (ff(), ff = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), tf = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), bf();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), bf();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), bf();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(If)
            }
          }
        }, await (0, ef.c)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Lf((tf => {
          ff = tf
        }))
      }
      playVideoAd(ff, tf) {
        this.setOnEndCb(ff), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(ff) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ff.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ff.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: ff.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ff => console.info(ff)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);