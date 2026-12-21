export const id = 213;
export const ids = [213];
export const modules = {
  10265: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      GameDistributionSdkAdaptor: () => Qk
    });
    var rk = jk(1796),
      Yk = jk(1516);
    class Qk extends rk.c {
      constructor(kk) {
        super(), this.setOnEndCb = kk, this.name = "gamedistribution"
      }
      static async setup() {
        let kk;
        let Rk;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: jk => {
            const rk = () => {
              Rk && (window.adCompleteSoResume(), Rk = !1), kk && (kk(), kk = null)
            };
            switch (jk.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), Rk = !1, kk ? (kk(), kk = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), Rk = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), rk();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), rk();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), rk();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(jk)
            }
          }
        }, await (0, Yk.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Qk((Rk => {
          kk = Rk
        }))
      }
      playVideoAd(kk, Rk) {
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