export const id = 188;
export const ids = [188];
export const modules = {
  8916: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      AditudeSdkAdaptor: () => nf
    });
    var bf = If(1626),
      ef = If(1351);
    const Lf = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class nf extends bf.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, ef.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new nf
      }
      playVideoAd(ff, tf) {
        this.playVideoOrRewarded("video", ff, ff)
      }
      playRewarded(ff, tf) {
        this.playVideoOrRewarded("rewarded", ff, tf)
      }
      renderBanner(ff) {
        const tf = this.getBaseDivId(ff.adId, ff.width, ff.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ff.divId,
            baseDivId: tf
          }])
        }))
      }
      getBaseDivId(ff, tf, If) {
        return `pb-slot-bloxdio-${tf}-${If}${ff>1?`-${ff}`:""}`
      }
      playVideoOrRewarded(ff, tf, If) {
        var bf;
        let ef = !1;
        const nf = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", ef = !0
          },
          Ef = (ff, tf) => {
            console.error(`AD: Error while playing Aditude video ad: ${ff}:`, tf), nf(), If()
          };
        if (console.log(`AD: Requesting Aditude ${ff} ad`), void 0 === (null === (bf = window.tude) || void 0 === bf ? void 0 : bf.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ff} ad playing`), void Ef("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Lf[ff],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((If => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), If.on("playerClose", ((If, bf) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ff} ad`), nf(), tf()
              })).on("adPrefetchError", ((ff, tf) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Ef("Prefetch error", tf)
              })).on("adError", ((ff, tf) => {
                console.log("AD: Inside Aditude player.on adError"), Ef("Generic error", tf)
              }));
              const bf = ff => {
                setTimeout((() => {
                  ef || If.setVideoVolume(.5)
                }), ff)
              };
              bf(500), bf(1e3), bf(1500), bf(2e3)
            })).catch((ff => {
              Ef("Error occurred while requesting instream player", ff)
            }))
          } catch (If) {
            Ef("Failed to request instream player", If)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);