export const id = 178;
export const ids = [178];
export const modules = {
  9117: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      AditudeSdkAdaptor: () => bt
    });
    var Lt = ht(1608),
      Rt = ht(1398);
    const At = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class bt extends Lt.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Rt.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new bt
      }
      playVideoAd(tt, pt) {
        this.playVideoOrRewarded("video", tt, tt)
      }
      playRewarded(tt, pt) {
        this.playVideoOrRewarded("rewarded", tt, pt)
      }
      renderBanner(tt) {
        const pt = this.getBaseDivId(tt.adId, tt.width, tt.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: tt.divId,
            baseDivId: pt
          }])
        }))
      }
      getBaseDivId(tt, pt, ht) {
        return `pb-slot-bloxdio-${pt}-${ht}${tt>1?`-${tt}`:""}`
      }
      playVideoOrRewarded(tt, pt, ht) {
        var Lt;
        let Rt = !1;
        const bt = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Rt = !0
          },
          Ut = (tt, pt) => {
            console.error(`AD: Error while playing Aditude video ad: ${tt}:`, pt), bt(), ht()
          };
        if (console.log(`AD: Requesting Aditude ${tt} ad`), void 0 === (null === (Lt = window.tude) || void 0 === Lt ? void 0 : Lt.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${tt} ad playing`), void Ut("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: At[tt],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((ht => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), ht.on("playerClose", ((ht, Lt) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${tt} ad`), bt(), pt()
              })).on("adPrefetchError", ((tt, pt) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Ut("Prefetch error", pt)
              })).on("adError", ((tt, pt) => {
                console.log("AD: Inside Aditude player.on adError"), Ut("Generic error", pt)
              }));
              const Lt = tt => {
                setTimeout((() => {
                  Rt || ht.setVideoVolume(.5)
                }), tt)
              };
              Lt(500), Lt(1e3), Lt(1500), Lt(2e3)
            })).catch((tt => {
              Ut("Error occurred while requesting instream player", tt)
            }))
          } catch (ht) {
            Ut("Failed to request instream player", ht)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);