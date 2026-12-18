export const id = 217;
export const ids = [217];
export const modules = {
  10414: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      AditudeSdkAdaptor: () => Ye
    });
    var Me = Ne(1811),
      qe = Ne(1515);
    const ye = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Ye extends Me.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, qe.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Ye
      }
      playVideoAd(ee, Pe) {
        this.playVideoOrRewarded("video", ee, ee)
      }
      playRewarded(ee, Pe) {
        this.playVideoOrRewarded("rewarded", ee, Pe)
      }
      renderBanner(ee) {
        const Pe = this.getBaseDivId(ee.adId, ee.width, ee.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ee.divId,
            baseDivId: Pe
          }])
        }))
      }
      getBaseDivId(ee, Pe, Ne) {
        return `pb-slot-bloxdio-${Pe}-${Ne}${ee>1?`-${ee}`:""}`
      }
      playVideoOrRewarded(ee, Pe, Ne) {
        var Me;
        let qe = !1;
        const Ye = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", qe = !0
          },
          te = (ee, Pe) => {
            console.error(`AD: Error while playing Aditude video ad: ${ee}:`, Pe), Ye(), Ne()
          };
        if (console.log(`AD: Requesting Aditude ${ee} ad`), void 0 === (null === (Me = window.tude) || void 0 === Me ? void 0 : Me.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ee} ad playing`), void te("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: ye[ee],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Ne => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Ne.on("playerClose", ((Ne, Me) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ee} ad`), Ye(), Pe()
              })).on("adPrefetchError", ((ee, Pe) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), te("Prefetch error", Pe)
              })).on("adError", ((ee, Pe) => {
                console.log("AD: Inside Aditude player.on adError"), te("Generic error", Pe)
              }));
              const Me = ee => {
                setTimeout((() => {
                  qe || Ne.setVideoVolume(.5)
                }), ee)
              };
              Me(500), Me(1e3), Me(1500), Me(2e3)
            })).catch((ee => {
              te("Error occurred while requesting instream player", ee)
            }))
          } catch (Ne) {
            te("Failed to request instream player", Ne)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);