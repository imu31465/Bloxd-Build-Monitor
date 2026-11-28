export const id = 175;
export const ids = [175];
export const modules = {
  7829: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      AditudeSdkAdaptor: () => WJ
    });
    var eJ = cJ(1382),
      sJ = cJ(1191);
    const nJ = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class WJ extends eJ.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, sJ.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new WJ
      }
      playVideoAd(JJ, ZJ) {
        this.playVideoOrRewarded("video", JJ, JJ)
      }
      playRewarded(JJ, ZJ) {
        this.playVideoOrRewarded("rewarded", JJ, ZJ)
      }
      renderBanner(JJ) {
        const ZJ = this.getBaseDivId(JJ.adId, JJ.width, JJ.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: JJ.divId,
            baseDivId: ZJ
          }])
        }))
      }
      getBaseDivId(JJ, ZJ, cJ) {
        return `pb-slot-bloxdio-${ZJ}-${cJ}${JJ>1?`-${JJ}`:""}`
      }
      playVideoOrRewarded(JJ, ZJ, cJ) {
        var eJ;
        let sJ = !1;
        const WJ = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", sJ = !0
          },
          PJ = (JJ, ZJ) => {
            console.error(`AD: Error while playing Aditude video ad: ${JJ}:`, ZJ), WJ(), cJ()
          };
        if (console.log(`AD: Requesting Aditude ${JJ} ad`), void 0 === (null === (eJ = window.tude) || void 0 === eJ ? void 0 : eJ.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${JJ} ad playing`), void PJ("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: nJ[JJ],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((cJ => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), cJ.on("playerClose", ((cJ, eJ) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${JJ} ad`), WJ(), ZJ()
              })).on("adPrefetchError", ((JJ, ZJ) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), PJ("Prefetch error", ZJ)
              })).on("adError", ((JJ, ZJ) => {
                console.log("AD: Inside Aditude player.on adError"), PJ("Generic error", ZJ)
              }));
              const eJ = JJ => {
                setTimeout((() => {
                  sJ || cJ.setVideoVolume(.5)
                }), JJ)
              };
              eJ(500), eJ(1e3), eJ(1500), eJ(2e3)
            })).catch((JJ => {
              PJ("Error occurred while requesting instream player", JJ)
            }))
          } catch (cJ) {
            PJ("Failed to request instream player", cJ)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);