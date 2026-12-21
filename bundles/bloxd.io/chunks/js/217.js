export const id = 217;
export const ids = [217];
export const modules = {
  10293: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      AditudeSdkAdaptor: () => wk
    });
    var rk = jk(1796),
      Yk = jk(1516);
    const Qk = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class wk extends rk.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Yk.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new wk
      }
      playVideoAd(kk, Rk) {
        this.playVideoOrRewarded("video", kk, kk)
      }
      playRewarded(kk, Rk) {
        this.playVideoOrRewarded("rewarded", kk, Rk)
      }
      renderBanner(kk) {
        const Rk = this.getBaseDivId(kk.adId, kk.width, kk.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: kk.divId,
            baseDivId: Rk
          }])
        }))
      }
      getBaseDivId(kk, Rk, jk) {
        return `pb-slot-bloxdio-${Rk}-${jk}${kk>1?`-${kk}`:""}`
      }
      playVideoOrRewarded(kk, Rk, jk) {
        var rk;
        let Yk = !1;
        const wk = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Yk = !0
          },
          Tk = (kk, Rk) => {
            console.error(`AD: Error while playing Aditude video ad: ${kk}:`, Rk), wk(), jk()
          };
        if (console.log(`AD: Requesting Aditude ${kk} ad`), void 0 === (null === (rk = window.tude) || void 0 === rk ? void 0 : rk.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${kk} ad playing`), void Tk("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Qk[kk],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((jk => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), jk.on("playerClose", ((jk, rk) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${kk} ad`), wk(), Rk()
              })).on("adPrefetchError", ((kk, Rk) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Tk("Prefetch error", Rk)
              })).on("adError", ((kk, Rk) => {
                console.log("AD: Inside Aditude player.on adError"), Tk("Generic error", Rk)
              }));
              const rk = kk => {
                setTimeout((() => {
                  Yk || jk.setVideoVolume(.5)
                }), kk)
              };
              rk(500), rk(1e3), rk(1500), rk(2e3)
            })).catch((kk => {
              Tk("Error occurred while requesting instream player", kk)
            }))
          } catch (jk) {
            Tk("Failed to request instream player", jk)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);