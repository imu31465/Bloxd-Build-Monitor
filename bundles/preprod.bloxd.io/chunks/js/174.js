export const id = 174;
export const ids = [174];
export const modules = {
  8529: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      AditudeSdkAdaptor: () => Ys
    });
    var fs = xs(1613),
      Bs = xs(1403);
    const Gs = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Ys extends fs.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Bs.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Ys
      }
      playVideoAd(ss, ds) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, ds) {
        this.playVideoOrRewarded("rewarded", ss, ds)
      }
      renderBanner(ss) {
        const ds = this.getBaseDivId(ss.adId, ss.width, ss.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ss.divId,
            baseDivId: ds
          }])
        }))
      }
      getBaseDivId(ss, ds, xs) {
        return `pb-slot-bloxdio-${ds}-${xs}${ss>1?`-${ss}`:""}`
      }
      playVideoOrRewarded(ss, ds, xs) {
        var fs;
        let Bs = !1;
        const Ys = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Bs = !0
          },
          Xs = (ss, ds) => {
            console.error(`AD: Error while playing Aditude video ad: ${ss}:`, ds), Ys(), xs()
          };
        if (console.log(`AD: Requesting Aditude ${ss} ad`), void 0 === (null === (fs = window.tude) || void 0 === fs ? void 0 : fs.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ss} ad playing`), void Xs("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Gs[ss],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((xs => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), xs.on("playerClose", ((xs, fs) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ss} ad`), Ys(), ds()
              })).on("adPrefetchError", ((ss, ds) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Xs("Prefetch error", ds)
              })).on("adError", ((ss, ds) => {
                console.log("AD: Inside Aditude player.on adError"), Xs("Generic error", ds)
              }));
              const fs = ss => {
                setTimeout((() => {
                  Bs || xs.setVideoVolume(.5)
                }), ss)
              };
              fs(500), fs(1e3), fs(1500), fs(2e3)
            })).catch((ss => {
              Xs("Error occurred while requesting instream player", ss)
            }))
          } catch (xs) {
            Xs("Failed to request instream player", xs)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);