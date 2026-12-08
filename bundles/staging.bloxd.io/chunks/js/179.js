export const id = 179;
export const ids = [179];
export const modules = {
  8845: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      AditudeSdkAdaptor: () => SP
    });
    var AP = RP(1635),
      fP = RP(1409);
    const sP = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class SP extends AP.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, fP.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new SP
      }
      playVideoAd(PP, JP) {
        this.playVideoOrRewarded("video", PP, PP)
      }
      playRewarded(PP, JP) {
        this.playVideoOrRewarded("rewarded", PP, JP)
      }
      renderBanner(PP) {
        const JP = this.getBaseDivId(PP.adId, PP.width, PP.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: PP.divId,
            baseDivId: JP
          }])
        }))
      }
      getBaseDivId(PP, JP, RP) {
        return `pb-slot-bloxdio-${JP}-${RP}${PP>1?`-${PP}`:""}`
      }
      playVideoOrRewarded(PP, JP, RP) {
        var AP;
        let fP = !1;
        const SP = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", fP = !0
          },
          GP = (PP, JP) => {
            console.error(`AD: Error while playing Aditude video ad: ${PP}:`, JP), SP(), RP()
          };
        if (console.log(`AD: Requesting Aditude ${PP} ad`), void 0 === (null === (AP = window.tude) || void 0 === AP ? void 0 : AP.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${PP} ad playing`), void GP("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: sP[PP],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((RP => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), RP.on("playerClose", ((RP, AP) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${PP} ad`), SP(), JP()
              })).on("adPrefetchError", ((PP, JP) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), GP("Prefetch error", JP)
              })).on("adError", ((PP, JP) => {
                console.log("AD: Inside Aditude player.on adError"), GP("Generic error", JP)
              }));
              const AP = PP => {
                setTimeout((() => {
                  fP || RP.setVideoVolume(.5)
                }), PP)
              };
              AP(500), AP(1e3), AP(1500), AP(2e3)
            })).catch((PP => {
              GP("Error occurred while requesting instream player", PP)
            }))
          } catch (RP) {
            GP("Failed to request instream player", RP)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);