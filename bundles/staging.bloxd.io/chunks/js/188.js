export const id = 188;
export const ids = [188];
export const modules = {
  8997: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      AditudeSdkAdaptor: () => Zr
    });
    var mr = or(1579),
      xr = or(1310);
    const Vr = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Zr extends mr.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, xr.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Zr
      }
      playVideoAd(rr, Wr) {
        this.playVideoOrRewarded("video", rr, rr)
      }
      playRewarded(rr, Wr) {
        this.playVideoOrRewarded("rewarded", rr, Wr)
      }
      renderBanner(rr) {
        const Wr = this.getBaseDivId(rr.adId, rr.width, rr.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: rr.divId,
            baseDivId: Wr
          }])
        }))
      }
      getBaseDivId(rr, Wr, or) {
        return `pb-slot-bloxdio-${Wr}-${or}${rr>1?`-${rr}`:""}`
      }
      playVideoOrRewarded(rr, Wr, or) {
        var mr;
        let xr = !1;
        const Zr = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", xr = !0
          },
          dr = (rr, Wr) => {
            console.error(`AD: Error while playing Aditude video ad: ${rr}:`, Wr), Zr(), or()
          };
        if (console.log(`AD: Requesting Aditude ${rr} ad`), void 0 === (null === (mr = window.tude) || void 0 === mr ? void 0 : mr.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${rr} ad playing`), void dr("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Vr[rr],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((or => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), or.on("playerClose", ((or, mr) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${rr} ad`), Zr(), Wr()
              })).on("adPrefetchError", ((rr, Wr) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), dr("Prefetch error", Wr)
              })).on("adError", ((rr, Wr) => {
                console.log("AD: Inside Aditude player.on adError"), dr("Generic error", Wr)
              }));
              const mr = rr => {
                setTimeout((() => {
                  xr || or.setVideoVolume(.5)
                }), rr)
              };
              mr(500), mr(1e3), mr(1500), mr(2e3)
            })).catch((rr => {
              dr("Error occurred while requesting instream player", rr)
            }))
          } catch (or) {
            dr("Failed to request instream player", or)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);