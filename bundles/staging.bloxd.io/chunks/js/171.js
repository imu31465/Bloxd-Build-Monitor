export const id = 171;
export const ids = [171];
export const modules = {
  7918: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      AditudeSdkAdaptor: () => Ks
    });
    var Ts = fs(1459),
      ws = fs(1237);
    const Ds = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Ks extends Ts.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, ws.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Ks
      }
      playVideoAd(ss, Qs) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, Qs) {
        this.playVideoOrRewarded("rewarded", ss, Qs)
      }
      renderBanner(ss) {
        const Qs = this.getBaseDivId(ss.adId, ss.width, ss.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ss.divId,
            baseDivId: Qs
          }])
        }))
      }
      getBaseDivId(ss, Qs, fs) {
        return `pb-slot-bloxdio-${Qs}-${fs}${ss>1?`-${ss}`:""}`
      }
      playVideoOrRewarded(ss, Qs, fs) {
        var Ts;
        let ws = !1;
        const Ks = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", ws = !0
          },
          ls = (ss, Qs) => {
            console.error(`AD: Error while playing Aditude video ad: ${ss}:`, Qs), Ks(), fs()
          };
        if (console.log(`AD: Requesting Aditude ${ss} ad`), void 0 === (null === (Ts = window.tude) || void 0 === Ts ? void 0 : Ts.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ss} ad playing`), void ls("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Ds[ss],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((fs => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), fs.on("playerClose", ((fs, Ts) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ss} ad`), Ks(), Qs()
              })).on("adPrefetchError", ((ss, Qs) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), ls("Prefetch error", Qs)
              })).on("adError", ((ss, Qs) => {
                console.log("AD: Inside Aditude player.on adError"), ls("Generic error", Qs)
              }));
              const Ts = ss => {
                setTimeout((() => {
                  ws || fs.setVideoVolume(.5)
                }), ss)
              };
              Ts(500), Ts(1e3), Ts(1500), Ts(2e3)
            })).catch((ss => {
              ls("Error occurred while requesting instream player", ss)
            }))
          } catch (fs) {
            ls("Failed to request instream player", fs)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);