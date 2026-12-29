export const id = 225;
export const ids = [225];
export const modules = {
  11358: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      AditudeSdkAdaptor: () => wk
    });
    var Xk = Ck(1801),
      Sk = Ck(1477);
    const Tk = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class wk extends Xk.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Sk.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new wk
      }
      playVideoAd(kk, ek) {
        this.playVideoOrRewarded("video", kk, kk)
      }
      playRewarded(kk, ek) {
        this.playVideoOrRewarded("rewarded", kk, ek)
      }
      renderBanner(kk) {
        const ek = this.getBaseDivId(kk.adId, kk.width, kk.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: kk.divId,
            baseDivId: ek
          }])
        }))
      }
      getBaseDivId(kk, ek, Ck) {
        return `pb-slot-bloxdio-${ek}-${Ck}${kk>1?`-${kk}`:""}`
      }
      playVideoOrRewarded(kk, ek, Ck) {
        var Xk;
        let Sk = !1;
        const wk = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Sk = !0
          },
          ik = (kk, ek) => {
            console.error(`AD: Error while playing Aditude video ad: ${kk}:`, ek), wk(), Ck()
          };
        if (console.log(`AD: Requesting Aditude ${kk} ad`), void 0 === (null === (Xk = window.tude) || void 0 === Xk ? void 0 : Xk.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${kk} ad playing`), void ik("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Tk[kk],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Ck => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Ck.on("playerClose", ((Ck, Xk) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${kk} ad`), wk(), ek()
              })).on("adPrefetchError", ((kk, ek) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), ik("Prefetch error", ek)
              })).on("adError", ((kk, ek) => {
                console.log("AD: Inside Aditude player.on adError"), ik("Generic error", ek)
              }));
              const Xk = kk => {
                setTimeout((() => {
                  Sk || Ck.setVideoVolume(.5)
                }), kk)
              };
              Xk(500), Xk(1e3), Xk(1500), Xk(2e3)
            })).catch((kk => {
              ik("Error occurred while requesting instream player", kk)
            }))
          } catch (Ck) {
            ik("Failed to request instream player", Ck)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);