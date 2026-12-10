export const id = 178;
export const ids = [178];
export const modules = {
  9233: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      AditudeSdkAdaptor: () => uN
    });
    var tN = eN(1641),
      ON = eN(1416);
    const VN = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class uN extends tN.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, ON.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new uN
      }
      playVideoAd(NN, nN) {
        this.playVideoOrRewarded("video", NN, NN)
      }
      playRewarded(NN, nN) {
        this.playVideoOrRewarded("rewarded", NN, nN)
      }
      renderBanner(NN) {
        const nN = this.getBaseDivId(NN.adId, NN.width, NN.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: NN.divId,
            baseDivId: nN
          }])
        }))
      }
      getBaseDivId(NN, nN, eN) {
        return `pb-slot-bloxdio-${nN}-${eN}${NN>1?`-${NN}`:""}`
      }
      playVideoOrRewarded(NN, nN, eN) {
        var tN;
        let ON = !1;
        const uN = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", ON = !0
          },
          KN = (NN, nN) => {
            console.error(`AD: Error while playing Aditude video ad: ${NN}:`, nN), uN(), eN()
          };
        if (console.log(`AD: Requesting Aditude ${NN} ad`), void 0 === (null === (tN = window.tude) || void 0 === tN ? void 0 : tN.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${NN} ad playing`), void KN("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: VN[NN],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((eN => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), eN.on("playerClose", ((eN, tN) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${NN} ad`), uN(), nN()
              })).on("adPrefetchError", ((NN, nN) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), KN("Prefetch error", nN)
              })).on("adError", ((NN, nN) => {
                console.log("AD: Inside Aditude player.on adError"), KN("Generic error", nN)
              }));
              const tN = NN => {
                setTimeout((() => {
                  ON || eN.setVideoVolume(.5)
                }), NN)
              };
              tN(500), tN(1e3), tN(1500), tN(2e3)
            })).catch((NN => {
              KN("Error occurred while requesting instream player", NN)
            }))
          } catch (eN) {
            KN("Failed to request instream player", eN)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);