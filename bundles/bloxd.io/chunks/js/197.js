export const id = 197;
export const ids = [197];
export const modules = {
  9463: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      AditudeSdkAdaptor: () => Op
    });
    var Zp = gp(1808),
      Tp = gp(1506);
    const zp = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Op extends Zp.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Tp.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Op
      }
      playVideoAd(pp, op) {
        this.playVideoOrRewarded("video", pp, pp)
      }
      playRewarded(pp, op) {
        this.playVideoOrRewarded("rewarded", pp, op)
      }
      renderBanner(pp) {
        const op = this.getBaseDivId(pp.adId, pp.width, pp.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: pp.divId,
            baseDivId: op
          }])
        }))
      }
      getBaseDivId(pp, op, gp) {
        return `pb-slot-bloxdio-${op}-${gp}${pp>1?`-${pp}`:""}`
      }
      playVideoOrRewarded(pp, op, gp) {
        var Zp;
        let Tp = !1;
        const Op = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Tp = !0
          },
          Dp = (pp, op) => {
            console.error(`AD: Error while playing Aditude video ad: ${pp}:`, op), Op(), gp()
          };
        if (console.log(`AD: Requesting Aditude ${pp} ad`), void 0 === (null === (Zp = window.tude) || void 0 === Zp ? void 0 : Zp.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${pp} ad playing`), void Dp("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: zp[pp],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((gp => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), gp.on("playerClose", ((gp, Zp) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${pp} ad`), Op(), op()
              })).on("adPrefetchError", ((pp, op) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Dp("Prefetch error", op)
              })).on("adError", ((pp, op) => {
                console.log("AD: Inside Aditude player.on adError"), Dp("Generic error", op)
              }));
              const Zp = pp => {
                setTimeout((() => {
                  Tp || gp.setVideoVolume(.5)
                }), pp)
              };
              Zp(500), Zp(1e3), Zp(1500), Zp(2e3)
            })).catch((pp => {
              Dp("Error occurred while requesting instream player", pp)
            }))
          } catch (gp) {
            Dp("Failed to request instream player", gp)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);