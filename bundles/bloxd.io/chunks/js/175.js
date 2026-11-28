export const id = 175;
export const ids = [175];
export const modules = {
  7715: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      AditudeSdkAdaptor: () => Wt
    });
    var dt = bt(1399),
      qt = bt(1195);
    const Kt = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Wt extends dt.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, qt.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Wt
      }
      playVideoAd(tt, jt) {
        this.playVideoOrRewarded("video", tt, tt)
      }
      playRewarded(tt, jt) {
        this.playVideoOrRewarded("rewarded", tt, jt)
      }
      renderBanner(tt) {
        const jt = this.getBaseDivId(tt.adId, tt.width, tt.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: tt.divId,
            baseDivId: jt
          }])
        }))
      }
      getBaseDivId(tt, jt, bt) {
        return `pb-slot-bloxdio-${jt}-${bt}${tt>1?`-${tt}`:""}`
      }
      playVideoOrRewarded(tt, jt, bt) {
        var dt;
        let qt = !1;
        const Wt = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", qt = !0
          },
          Dt = (tt, jt) => {
            console.error(`AD: Error while playing Aditude video ad: ${tt}:`, jt), Wt(), bt()
          };
        if (console.log(`AD: Requesting Aditude ${tt} ad`), void 0 === (null === (dt = window.tude) || void 0 === dt ? void 0 : dt.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${tt} ad playing`), void Dt("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Kt[tt],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((bt => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), bt.on("playerClose", ((bt, dt) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${tt} ad`), Wt(), jt()
              })).on("adPrefetchError", ((tt, jt) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Dt("Prefetch error", jt)
              })).on("adError", ((tt, jt) => {
                console.log("AD: Inside Aditude player.on adError"), Dt("Generic error", jt)
              }));
              const dt = tt => {
                setTimeout((() => {
                  qt || bt.setVideoVolume(.5)
                }), tt)
              };
              dt(500), dt(1e3), dt(1500), dt(2e3)
            })).catch((tt => {
              Dt("Error occurred while requesting instream player", tt)
            }))
          } catch (bt) {
            Dt("Failed to request instream player", bt)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);