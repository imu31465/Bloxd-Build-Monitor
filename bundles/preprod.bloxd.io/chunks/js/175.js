export const id = 175;
export const ids = [175];
export const modules = {
  8094: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      AditudeSdkAdaptor: () => WF
    });
    var HF = pF(1516),
      oF = pF(1291);
    const vF = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class WF extends HF.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, oF.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new WF
      }
      playVideoAd(FF, jF) {
        this.playVideoOrRewarded("video", FF, FF)
      }
      playRewarded(FF, jF) {
        this.playVideoOrRewarded("rewarded", FF, jF)
      }
      renderBanner(FF) {
        const jF = this.getBaseDivId(FF.adId, FF.width, FF.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: FF.divId,
            baseDivId: jF
          }])
        }))
      }
      getBaseDivId(FF, jF, pF) {
        return `pb-slot-bloxdio-${jF}-${pF}${FF>1?`-${FF}`:""}`
      }
      playVideoOrRewarded(FF, jF, pF) {
        var HF;
        let oF = !1;
        const WF = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", oF = !0
          },
          tF = (FF, jF) => {
            console.error(`AD: Error while playing Aditude video ad: ${FF}:`, jF), WF(), pF()
          };
        if (console.log(`AD: Requesting Aditude ${FF} ad`), void 0 === (null === (HF = window.tude) || void 0 === HF ? void 0 : HF.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${FF} ad playing`), void tF("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: vF[FF],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((pF => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), pF.on("playerClose", ((pF, HF) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${FF} ad`), WF(), jF()
              })).on("adPrefetchError", ((FF, jF) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), tF("Prefetch error", jF)
              })).on("adError", ((FF, jF) => {
                console.log("AD: Inside Aditude player.on adError"), tF("Generic error", jF)
              }));
              const HF = FF => {
                setTimeout((() => {
                  oF || pF.setVideoVolume(.5)
                }), FF)
              };
              HF(500), HF(1e3), HF(1500), HF(2e3)
            })).catch((FF => {
              tF("Error occurred while requesting instream player", FF)
            }))
          } catch (pF) {
            tF("Failed to request instream player", pF)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);