export const id = 174;
export const ids = [174];
export const modules = {
  8551: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      AditudeSdkAdaptor: () => uF
    });
    var KF = IF(1579),
      sF = IF(1373);
    const AF = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class uF extends KF.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, sF.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new uF
      }
      playVideoAd(FF, cF) {
        this.playVideoOrRewarded("video", FF, FF)
      }
      playRewarded(FF, cF) {
        this.playVideoOrRewarded("rewarded", FF, cF)
      }
      renderBanner(FF) {
        const cF = this.getBaseDivId(FF.adId, FF.width, FF.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: FF.divId,
            baseDivId: cF
          }])
        }))
      }
      getBaseDivId(FF, cF, IF) {
        return `pb-slot-bloxdio-${cF}-${IF}${FF>1?`-${FF}`:""}`
      }
      playVideoOrRewarded(FF, cF, IF) {
        var KF;
        let sF = !1;
        const uF = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", sF = !0
          },
          iF = (FF, cF) => {
            console.error(`AD: Error while playing Aditude video ad: ${FF}:`, cF), uF(), IF()
          };
        if (console.log(`AD: Requesting Aditude ${FF} ad`), void 0 === (null === (KF = window.tude) || void 0 === KF ? void 0 : KF.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${FF} ad playing`), void iF("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: AF[FF],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((IF => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), IF.on("playerClose", ((IF, KF) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${FF} ad`), uF(), cF()
              })).on("adPrefetchError", ((FF, cF) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), iF("Prefetch error", cF)
              })).on("adError", ((FF, cF) => {
                console.log("AD: Inside Aditude player.on adError"), iF("Generic error", cF)
              }));
              const KF = FF => {
                setTimeout((() => {
                  sF || IF.setVideoVolume(.5)
                }), FF)
              };
              KF(500), KF(1e3), KF(1500), KF(2e3)
            })).catch((FF => {
              iF("Error occurred while requesting instream player", FF)
            }))
          } catch (IF) {
            iF("Failed to request instream player", IF)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);