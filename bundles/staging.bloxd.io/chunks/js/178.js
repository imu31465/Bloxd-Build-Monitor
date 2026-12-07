export const id = 178;
export const ids = [178];
export const modules = {
  8777: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      AditudeSdkAdaptor: () => Sb
    });
    var Yb = Qb(1669),
      Vb = Qb(1452);
    const Hb = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Sb extends Yb.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Vb.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Sb
      }
      playVideoAd(bb, Lb) {
        this.playVideoOrRewarded("video", bb, bb)
      }
      playRewarded(bb, Lb) {
        this.playVideoOrRewarded("rewarded", bb, Lb)
      }
      renderBanner(bb) {
        const Lb = this.getBaseDivId(bb.adId, bb.width, bb.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: bb.divId,
            baseDivId: Lb
          }])
        }))
      }
      getBaseDivId(bb, Lb, Qb) {
        return `pb-slot-bloxdio-${Lb}-${Qb}${bb>1?`-${bb}`:""}`
      }
      playVideoOrRewarded(bb, Lb, Qb) {
        var Yb;
        let Vb = !1;
        const Sb = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Vb = !0
          },
          rb = (bb, Lb) => {
            console.error(`AD: Error while playing Aditude video ad: ${bb}:`, Lb), Sb(), Qb()
          };
        if (console.log(`AD: Requesting Aditude ${bb} ad`), void 0 === (null === (Yb = window.tude) || void 0 === Yb ? void 0 : Yb.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${bb} ad playing`), void rb("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Hb[bb],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Qb => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Qb.on("playerClose", ((Qb, Yb) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${bb} ad`), Sb(), Lb()
              })).on("adPrefetchError", ((bb, Lb) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), rb("Prefetch error", Lb)
              })).on("adError", ((bb, Lb) => {
                console.log("AD: Inside Aditude player.on adError"), rb("Generic error", Lb)
              }));
              const Yb = bb => {
                setTimeout((() => {
                  Vb || Qb.setVideoVolume(.5)
                }), bb)
              };
              Yb(500), Yb(1e3), Yb(1500), Yb(2e3)
            })).catch((bb => {
              rb("Error occurred while requesting instream player", bb)
            }))
          } catch (Qb) {
            rb("Failed to request instream player", Qb)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);