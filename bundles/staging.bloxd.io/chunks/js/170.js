export const id = 170;
export const ids = [170];
export const modules = {
  7685: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      GameDistributionSdkAdaptor: () => Kt
    });
    var dt = bt(1399),
      qt = bt(1195);
    class Kt extends dt.b {
      constructor(tt) {
        super(), this.setOnEndCb = tt, this.name = "gamedistribution"
      }
      static async setup() {
        let tt;
        let jt;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: bt => {
            const dt = () => {
              jt && (window.adCompleteSoResume(), jt = !1), tt && (tt(), tt = null)
            };
            switch (bt.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), jt = !1, tt ? (tt(), tt = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), jt = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), dt();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), dt();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), dt();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(bt)
            }
          }
        }, await (0, qt.c)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Kt((jt => {
          tt = jt
        }))
      }
      playVideoAd(tt, jt) {
        this.setOnEndCb(tt), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(tt) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(tt.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, tt.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: tt.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((tt => console.info(tt)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);