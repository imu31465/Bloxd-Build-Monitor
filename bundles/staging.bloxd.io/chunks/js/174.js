export const id = 174;
export const ids = [174];
export const modules = {
  8462: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      AditudeSdkAdaptor: () => bs
    });
    var Ps = qs(1647),
      as = qs(1444);
    const Ys = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class bs extends Ps.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, as.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new bs
      }
      playVideoAd(ss, Ms) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, Ms) {
        this.playVideoOrRewarded("rewarded", ss, Ms)
      }
      renderBanner(ss) {
        const Ms = this.getBaseDivId(ss.adId, ss.width, ss.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ss.divId,
            baseDivId: Ms
          }])
        }))
      }
      getBaseDivId(ss, Ms, qs) {
        return `pb-slot-bloxdio-${Ms}-${qs}${ss>1?`-${ss}`:""}`
      }
      playVideoOrRewarded(ss, Ms, qs) {
        var Ps;
        let as = !1;
        const bs = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", as = !0
          },
          gs = (ss, Ms) => {
            console.error(`AD: Error while playing Aditude video ad: ${ss}:`, Ms), bs(), qs()
          };
        if (console.log(`AD: Requesting Aditude ${ss} ad`), void 0 === (null === (Ps = window.tude) || void 0 === Ps ? void 0 : Ps.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ss} ad playing`), void gs("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Ys[ss],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((qs => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), qs.on("playerClose", ((qs, Ps) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ss} ad`), bs(), Ms()
              })).on("adPrefetchError", ((ss, Ms) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), gs("Prefetch error", Ms)
              })).on("adError", ((ss, Ms) => {
                console.log("AD: Inside Aditude player.on adError"), gs("Generic error", Ms)
              }));
              const Ps = ss => {
                setTimeout((() => {
                  as || qs.setVideoVolume(.5)
                }), ss)
              };
              Ps(500), Ps(1e3), Ps(1500), Ps(2e3)
            })).catch((ss => {
              gs("Error occurred while requesting instream player", ss)
            }))
          } catch (qs) {
            gs("Failed to request instream player", qs)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);