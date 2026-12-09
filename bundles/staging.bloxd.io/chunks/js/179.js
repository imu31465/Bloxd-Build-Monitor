export const id = 179;
export const ids = [179];
export const modules = {
  8790: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      AditudeSdkAdaptor: () => Re
    });
    var le = je(1622),
      Me = je(1384);
    const ae = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Re extends le.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Me.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Re
      }
      playVideoAd(ee, Qe) {
        this.playVideoOrRewarded("video", ee, ee)
      }
      playRewarded(ee, Qe) {
        this.playVideoOrRewarded("rewarded", ee, Qe)
      }
      renderBanner(ee) {
        const Qe = this.getBaseDivId(ee.adId, ee.width, ee.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ee.divId,
            baseDivId: Qe
          }])
        }))
      }
      getBaseDivId(ee, Qe, je) {
        return `pb-slot-bloxdio-${Qe}-${je}${ee>1?`-${ee}`:""}`
      }
      playVideoOrRewarded(ee, Qe, je) {
        var le;
        let Me = !1;
        const Re = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Me = !0
          },
          ne = (ee, Qe) => {
            console.error(`AD: Error while playing Aditude video ad: ${ee}:`, Qe), Re(), je()
          };
        if (console.log(`AD: Requesting Aditude ${ee} ad`), void 0 === (null === (le = window.tude) || void 0 === le ? void 0 : le.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ee} ad playing`), void ne("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: ae[ee],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((je => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), je.on("playerClose", ((je, le) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ee} ad`), Re(), Qe()
              })).on("adPrefetchError", ((ee, Qe) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), ne("Prefetch error", Qe)
              })).on("adError", ((ee, Qe) => {
                console.log("AD: Inside Aditude player.on adError"), ne("Generic error", Qe)
              }));
              const le = ee => {
                setTimeout((() => {
                  Me || je.setVideoVolume(.5)
                }), ee)
              };
              le(500), le(1e3), le(1500), le(2e3)
            })).catch((ee => {
              ne("Error occurred while requesting instream player", ee)
            }))
          } catch (je) {
            ne("Failed to request instream player", je)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);