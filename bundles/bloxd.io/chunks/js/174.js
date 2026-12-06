export const id = 174;
export const ids = [174];
export const modules = {
  8677: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      AditudeSdkAdaptor: () => Ps
    });
    var ks = ts(1614),
      os = ts(1407);
    const Es = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Ps extends ks.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, os.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Ps
      }
      playVideoAd(ss, Cs) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, Cs) {
        this.playVideoOrRewarded("rewarded", ss, Cs)
      }
      renderBanner(ss) {
        const Cs = this.getBaseDivId(ss.adId, ss.width, ss.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ss.divId,
            baseDivId: Cs
          }])
        }))
      }
      getBaseDivId(ss, Cs, ts) {
        return `pb-slot-bloxdio-${Cs}-${ts}${ss>1?`-${ss}`:""}`
      }
      playVideoOrRewarded(ss, Cs, ts) {
        var ks;
        let os = !1;
        const Ps = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", os = !0
          },
          Os = (ss, Cs) => {
            console.error(`AD: Error while playing Aditude video ad: ${ss}:`, Cs), Ps(), ts()
          };
        if (console.log(`AD: Requesting Aditude ${ss} ad`), void 0 === (null === (ks = window.tude) || void 0 === ks ? void 0 : ks.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ss} ad playing`), void Os("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Es[ss],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((ts => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), ts.on("playerClose", ((ts, ks) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ss} ad`), Ps(), Cs()
              })).on("adPrefetchError", ((ss, Cs) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Os("Prefetch error", Cs)
              })).on("adError", ((ss, Cs) => {
                console.log("AD: Inside Aditude player.on adError"), Os("Generic error", Cs)
              }));
              const ks = ss => {
                setTimeout((() => {
                  os || ts.setVideoVolume(.5)
                }), ss)
              };
              ks(500), ks(1e3), ks(1500), ks(2e3)
            })).catch((ss => {
              Os("Error occurred while requesting instream player", ss)
            }))
          } catch (ts) {
            Os("Failed to request instream player", ts)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);