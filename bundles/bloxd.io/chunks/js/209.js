export const id = 209;
export const ids = [209];
export const modules = {
  10057: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      AditudeSdkAdaptor: () => EI
    });
    var pI = iI(1827),
      rI = iI(1553);
    const mI = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class EI extends pI.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, rI.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new EI
      }
      playVideoAd(II, JI) {
        this.playVideoOrRewarded("video", II, II)
      }
      playRewarded(II, JI) {
        this.playVideoOrRewarded("rewarded", II, JI)
      }
      renderBanner(II) {
        const JI = this.getBaseDivId(II.adId, II.width, II.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: II.divId,
            baseDivId: JI
          }])
        }))
      }
      getBaseDivId(II, JI, iI) {
        return `pb-slot-bloxdio-${JI}-${iI}${II>1?`-${II}`:""}`
      }
      playVideoOrRewarded(II, JI, iI) {
        var pI;
        let rI = !1;
        const EI = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", rI = !0
          },
          gI = (II, JI) => {
            console.error(`AD: Error while playing Aditude video ad: ${II}:`, JI), EI(), iI()
          };
        if (console.log(`AD: Requesting Aditude ${II} ad`), void 0 === (null === (pI = window.tude) || void 0 === pI ? void 0 : pI.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${II} ad playing`), void gI("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: mI[II],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((iI => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), iI.on("playerClose", ((iI, pI) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${II} ad`), EI(), JI()
              })).on("adPrefetchError", ((II, JI) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), gI("Prefetch error", JI)
              })).on("adError", ((II, JI) => {
                console.log("AD: Inside Aditude player.on adError"), gI("Generic error", JI)
              }));
              const pI = II => {
                setTimeout((() => {
                  rI || iI.setVideoVolume(.5)
                }), II)
              };
              pI(500), pI(1e3), pI(1500), pI(2e3)
            })).catch((II => {
              gI("Error occurred while requesting instream player", II)
            }))
          } catch (iI) {
            gI("Failed to request instream player", iI)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);