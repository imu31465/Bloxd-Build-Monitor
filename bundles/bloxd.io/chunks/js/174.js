export const id = 174;
export const ids = [174];
export const modules = {
  8410: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      AditudeSdkAdaptor: () => pU
    });
    var tU = FU(1643),
      aU = FU(1398);
    const gU = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class pU extends tU.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, aU.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new pU
      }
      playVideoAd(UU, uU) {
        this.playVideoOrRewarded("video", UU, UU)
      }
      playRewarded(UU, uU) {
        this.playVideoOrRewarded("rewarded", UU, uU)
      }
      renderBanner(UU) {
        const uU = this.getBaseDivId(UU.adId, UU.width, UU.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: UU.divId,
            baseDivId: uU
          }])
        }))
      }
      getBaseDivId(UU, uU, FU) {
        return `pb-slot-bloxdio-${uU}-${FU}${UU>1?`-${UU}`:""}`
      }
      playVideoOrRewarded(UU, uU, FU) {
        var tU;
        let aU = !1;
        const pU = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", aU = !0
          },
          nU = (UU, uU) => {
            console.error(`AD: Error while playing Aditude video ad: ${UU}:`, uU), pU(), FU()
          };
        if (console.log(`AD: Requesting Aditude ${UU} ad`), void 0 === (null === (tU = window.tude) || void 0 === tU ? void 0 : tU.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${UU} ad playing`), void nU("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: gU[UU],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((FU => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), FU.on("playerClose", ((FU, tU) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${UU} ad`), pU(), uU()
              })).on("adPrefetchError", ((UU, uU) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), nU("Prefetch error", uU)
              })).on("adError", ((UU, uU) => {
                console.log("AD: Inside Aditude player.on adError"), nU("Generic error", uU)
              }));
              const tU = UU => {
                setTimeout((() => {
                  aU || FU.setVideoVolume(.5)
                }), UU)
              };
              tU(500), tU(1e3), tU(1500), tU(2e3)
            })).catch((UU => {
              nU("Error occurred while requesting instream player", UU)
            }))
          } catch (FU) {
            nU("Failed to request instream player", FU)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);