export const id = 175;
export const ids = [175];
export const modules = {
  8031: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      AditudeSdkAdaptor: () => Cr
    });
    var pr = tr(1508),
      sr = tr(1293);
    const Kr = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Cr extends pr.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, sr.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Cr
      }
      playVideoAd(rr, Lr) {
        this.playVideoOrRewarded("video", rr, rr)
      }
      playRewarded(rr, Lr) {
        this.playVideoOrRewarded("rewarded", rr, Lr)
      }
      renderBanner(rr) {
        const Lr = this.getBaseDivId(rr.adId, rr.width, rr.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: rr.divId,
            baseDivId: Lr
          }])
        }))
      }
      getBaseDivId(rr, Lr, tr) {
        return `pb-slot-bloxdio-${Lr}-${tr}${rr>1?`-${rr}`:""}`
      }
      playVideoOrRewarded(rr, Lr, tr) {
        var pr;
        let sr = !1;
        const Cr = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", sr = !0
          },
          br = (rr, Lr) => {
            console.error(`AD: Error while playing Aditude video ad: ${rr}:`, Lr), Cr(), tr()
          };
        if (console.log(`AD: Requesting Aditude ${rr} ad`), void 0 === (null === (pr = window.tude) || void 0 === pr ? void 0 : pr.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${rr} ad playing`), void br("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Kr[rr],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((tr => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), tr.on("playerClose", ((tr, pr) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${rr} ad`), Cr(), Lr()
              })).on("adPrefetchError", ((rr, Lr) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), br("Prefetch error", Lr)
              })).on("adError", ((rr, Lr) => {
                console.log("AD: Inside Aditude player.on adError"), br("Generic error", Lr)
              }));
              const pr = rr => {
                setTimeout((() => {
                  sr || tr.setVideoVolume(.5)
                }), rr)
              };
              pr(500), pr(1e3), pr(1500), pr(2e3)
            })).catch((rr => {
              br("Error occurred while requesting instream player", rr)
            }))
          } catch (tr) {
            br("Failed to request instream player", tr)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);