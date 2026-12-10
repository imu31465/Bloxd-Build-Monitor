export const id = 178;
export const ids = [178];
export const modules = {
  9002: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      AditudeSdkAdaptor: () => Es
    });
    var us = Gs(1586),
      ns = Gs(1364);
    const cs = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Es extends us.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, ns.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Es
      }
      playVideoAd(ss, ws) {
        this.playVideoOrRewarded("video", ss, ss)
      }
      playRewarded(ss, ws) {
        this.playVideoOrRewarded("rewarded", ss, ws)
      }
      renderBanner(ss) {
        const ws = this.getBaseDivId(ss.adId, ss.width, ss.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ss.divId,
            baseDivId: ws
          }])
        }))
      }
      getBaseDivId(ss, ws, Gs) {
        return `pb-slot-bloxdio-${ws}-${Gs}${ss>1?`-${ss}`:""}`
      }
      playVideoOrRewarded(ss, ws, Gs) {
        var us;
        let ns = !1;
        const Es = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", ns = !0
          },
          Ks = (ss, ws) => {
            console.error(`AD: Error while playing Aditude video ad: ${ss}:`, ws), Es(), Gs()
          };
        if (console.log(`AD: Requesting Aditude ${ss} ad`), void 0 === (null === (us = window.tude) || void 0 === us ? void 0 : us.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ss} ad playing`), void Ks("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: cs[ss],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Gs => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Gs.on("playerClose", ((Gs, us) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ss} ad`), Es(), ws()
              })).on("adPrefetchError", ((ss, ws) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Ks("Prefetch error", ws)
              })).on("adError", ((ss, ws) => {
                console.log("AD: Inside Aditude player.on adError"), Ks("Generic error", ws)
              }));
              const us = ss => {
                setTimeout((() => {
                  ns || Gs.setVideoVolume(.5)
                }), ss)
              };
              us(500), us(1e3), us(1500), us(2e3)
            })).catch((ss => {
              Ks("Error occurred while requesting instream player", ss)
            }))
          } catch (Gs) {
            Ks("Failed to request instream player", Gs)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);