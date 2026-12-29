export const id = 221;
export const ids = [221];
export const modules = {
  11331: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      GameDistributionSdkAdaptor: () => Tk
    });
    var Xk = Ck(1801),
      Sk = Ck(1477);
    class Tk extends Xk.b {
      constructor(kk) {
        super(), this.setOnEndCb = kk, this.name = "gamedistribution"
      }
      static async setup() {
        let kk;
        let ek;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: Ck => {
            const Xk = () => {
              ek && (window.adCompleteSoResume(), ek = !1), kk && (kk(), kk = null)
            };
            switch (Ck.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), ek = !1, kk ? (kk(), kk = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), ek = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), Xk();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), Xk();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), Xk();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(Ck)
            }
          }
        }, await (0, Sk.c)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Tk((ek => {
          kk = ek
        }))
      }
      playVideoAd(kk, ek) {
        this.setOnEndCb(kk), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(kk) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(kk.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, kk.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: kk.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((kk => console.info(kk)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);