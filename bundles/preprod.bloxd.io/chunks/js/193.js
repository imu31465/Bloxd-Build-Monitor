export const id = 193;
export const ids = [193];
export const modules = {
  9430: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      GameDistributionSdkAdaptor: () => zp
    });
    var Zp = gp(1808),
      Tp = gp(1506);
    class zp extends Zp.e {
      constructor(pp) {
        super(), this.setOnEndCb = pp, this.name = "gamedistribution"
      }
      static async setup() {
        let pp;
        let op;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: gp => {
            const Zp = () => {
              op && (window.adCompleteSoResume(), op = !1), pp && (pp(), pp = null)
            };
            switch (gp.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), op = !1, pp ? (pp(), pp = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), op = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), Zp();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), Zp();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), Zp();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(gp)
            }
          }
        }, await (0, Tp.c)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new zp((op => {
          pp = op
        }))
      }
      playVideoAd(pp, op) {
        this.setOnEndCb(pp), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(pp) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(pp.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, pp.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: pp.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((pp => console.info(pp)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);