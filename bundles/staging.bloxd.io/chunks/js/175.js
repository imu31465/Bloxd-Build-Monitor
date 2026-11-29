export const id = 175;
export const ids = [175];
export const modules = {
  7737: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      AditudeSdkAdaptor: () => AX
    });
    var fX = CX(1451),
      aX = CX(1262);
    const nX = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class AX extends fX.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, aX.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new AX
      }
      playVideoAd(XX, RX) {
        this.playVideoOrRewarded("video", XX, XX)
      }
      playRewarded(XX, RX) {
        this.playVideoOrRewarded("rewarded", XX, RX)
      }
      renderBanner(XX) {
        const RX = this.getBaseDivId(XX.adId, XX.width, XX.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: XX.divId,
            baseDivId: RX
          }])
        }))
      }
      getBaseDivId(XX, RX, CX) {
        return `pb-slot-bloxdio-${RX}-${CX}${XX>1?`-${XX}`:""}`
      }
      playVideoOrRewarded(XX, RX, CX) {
        var fX;
        let aX = !1;
        const AX = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", aX = !0
          },
          oX = (XX, RX) => {
            console.error(`AD: Error while playing Aditude video ad: ${XX}:`, RX), AX(), CX()
          };
        if (console.log(`AD: Requesting Aditude ${XX} ad`), void 0 === (null === (fX = window.tude) || void 0 === fX ? void 0 : fX.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${XX} ad playing`), void oX("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: nX[XX],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((CX => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), CX.on("playerClose", ((CX, fX) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${XX} ad`), AX(), RX()
              })).on("adPrefetchError", ((XX, RX) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), oX("Prefetch error", RX)
              })).on("adError", ((XX, RX) => {
                console.log("AD: Inside Aditude player.on adError"), oX("Generic error", RX)
              }));
              const fX = XX => {
                setTimeout((() => {
                  aX || CX.setVideoVolume(.5)
                }), XX)
              };
              fX(500), fX(1e3), fX(1500), fX(2e3)
            })).catch((XX => {
              oX("Error occurred while requesting instream player", XX)
            }))
          } catch (CX) {
            oX("Failed to request instream player", CX)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);