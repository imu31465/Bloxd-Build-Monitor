export const id = 184;
export const ids = [184];
export const modules = {
  8974: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      GameDistributionSdkAdaptor: () => Vr
    });
    var mr = or(1579),
      xr = or(1310);
    class Vr extends mr.c {
      constructor(rr) {
        super(), this.setOnEndCb = rr, this.name = "gamedistribution"
      }
      static async setup() {
        let rr;
        let Wr;
        return window.GD_OPTIONS = {
          gameId: "b35b336d21654aa5a378480d13ed7225",
          onEvent: or => {
            const mr = () => {
              Wr && (window.adCompleteSoResume(), Wr = !1), rr && (rr(), rr = null)
            };
            switch (or.name) {
              case "SDK_GAME_START":
                console.log("Gamedis SDK_GAME_START"), Wr = !1, rr ? (rr(), rr = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
                break;
              case "SDK_GAME_PAUSE":
                console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
                  preventMovement: !0
                }), Wr = !0;
                break;
              case "SDK_ERROR":
                console.error("Gamedis SDK_ERROR fired"), mr();
                break;
              case "SDK_GDPR_TRACKING":
              case "SDK_GDPR_TARGETING":
              default:
                break;
              case "AD_ERROR":
                console.error("Gamedis AD_ERROR fired"), mr();
                break;
              case "AD_IS_ALREADY_RUNNING":
                console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), mr();
                break;
              case "DISPLAYAD_ERROR":
                console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(or)
            }
          }
        }, await (0, xr.b)("https://html5.api.gamedistribution.com/main.min.js", {
          id: "gamedistribution-jssdk"
        }), new Vr((Wr => {
          rr = Wr
        }))
      }
      playVideoAd(rr, Wr) {
        this.setOnEndCb(rr), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
      }
      willRequestBanner() {
        return void 0 !== window.gdsdk.AdType.Display
      }
      renderBanner(rr) {
        console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(rr.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, rr.divId), window.gdsdk.showAd(window.gdsdk.AdType.Display, {
          containerId: rr.divId
        }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((rr => console.info(rr)))) : console.error("window.gdsdk.AdType.Display is undefined")
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);