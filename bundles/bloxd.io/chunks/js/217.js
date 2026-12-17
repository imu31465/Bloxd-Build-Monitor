export const id = 217;
export const ids = [217];
export const modules = {
  10582: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      AditudeSdkAdaptor: () => pU
    });
    var nU = eU(1818),
      FU = eU(1507);
    const OU = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class pU extends nU.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, FU.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new pU
      }
      playVideoAd(UU, jU) {
        this.playVideoOrRewarded("video", UU, UU)
      }
      playRewarded(UU, jU) {
        this.playVideoOrRewarded("rewarded", UU, jU)
      }
      renderBanner(UU) {
        const jU = this.getBaseDivId(UU.adId, UU.width, UU.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: UU.divId,
            baseDivId: jU
          }])
        }))
      }
      getBaseDivId(UU, jU, eU) {
        return `pb-slot-bloxdio-${jU}-${eU}${UU>1?`-${UU}`:""}`
      }
      playVideoOrRewarded(UU, jU, eU) {
        var nU;
        let FU = !1;
        const pU = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", FU = !0
          },
          KU = (UU, jU) => {
            console.error(`AD: Error while playing Aditude video ad: ${UU}:`, jU), pU(), eU()
          };
        if (console.log(`AD: Requesting Aditude ${UU} ad`), void 0 === (null === (nU = window.tude) || void 0 === nU ? void 0 : nU.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${UU} ad playing`), void KU("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: OU[UU],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((eU => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), eU.on("playerClose", ((eU, nU) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${UU} ad`), pU(), jU()
              })).on("adPrefetchError", ((UU, jU) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), KU("Prefetch error", jU)
              })).on("adError", ((UU, jU) => {
                console.log("AD: Inside Aditude player.on adError"), KU("Generic error", jU)
              }));
              const nU = UU => {
                setTimeout((() => {
                  FU || eU.setVideoVolume(.5)
                }), UU)
              };
              nU(500), nU(1e3), nU(1500), nU(2e3)
            })).catch((UU => {
              KU("Error occurred while requesting instream player", UU)
            }))
          } catch (eU) {
            KU("Failed to request instream player", eU)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);