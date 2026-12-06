export const id = 169;
export const ids = [169];
export const modules = {
  8657: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      GameDistributionSdkAdaptor: () => Es
    });
    var ks = ts(1614),
      os = ts(1407);
    class Es extends ks.e {
      constructor(ss) {
        super(), this.setOnEndCb = ss, this.name = "gamedistribution"
      }
      static async setup() {
        let ss;
        let Cs;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: ts => {
            const ks = () => {
              Cs && (window.adCompleteSoResume(), Cs = !1), ss && (ss(), ss = null)
            };
            switch (ts.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), Cs = !1, ss ? (ss(), ss = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), Cs = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), ks();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), ks();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), ks();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(ts)
            }
          }
        }, await (0, os.d)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Es((Cs => {
          ss = Cs
        }))
      }
      playVideoAd(ss, Cs) {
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