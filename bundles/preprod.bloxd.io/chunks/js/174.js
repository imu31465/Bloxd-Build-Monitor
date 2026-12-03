export const id = 174;
export const ids = [174];
export const modules = {
  8526: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      AditudeSdkAdaptor: () => eI
    });
    var WI = sI(1678),
      QI = sI(1448);
    const TI = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class eI extends WI.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, QI.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new eI
      }
      playVideoAd(II, RI) {
        this.playVideoOrRewarded("video", II, II)
      }
      playRewarded(II, RI) {
        this.playVideoOrRewarded("rewarded", II, RI)
      }
      renderBanner(II) {
        const RI = this.getBaseDivId(II.adId, II.width, II.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: II.divId,
            baseDivId: RI
          }])
        }))
      }
      getBaseDivId(II, RI, sI) {
        return `pb-slot-bloxdio-${RI}-${sI}${II>1?`-${II}`:""}`
      }
      playVideoOrRewarded(II, RI, sI) {
        var WI;
        let QI = !1;
        const eI = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", QI = !0
          },
          gI = (II, RI) => {
            console.error(`AD: Error while playing Aditude video ad: ${II}:`, RI), eI(), sI()
          };
        if (console.log(`AD: Requesting Aditude ${II} ad`), void 0 === (null === (WI = window.tude) || void 0 === WI ? void 0 : WI.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${II} ad playing`), void gI("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: TI[II],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((sI => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), sI.on("playerClose", ((sI, WI) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${II} ad`), eI(), RI()
              })).on("adPrefetchError", ((II, RI) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), gI("Prefetch error", RI)
              })).on("adError", ((II, RI) => {
                console.log("AD: Inside Aditude player.on adError"), gI("Generic error", RI)
              }));
              const WI = II => {
                setTimeout((() => {
                  QI || sI.setVideoVolume(.5)
                }), II)
              };
              WI(500), WI(1e3), WI(1500), WI(2e3)
            })).catch((II => {
              gI("Error occurred while requesting instream player", II)
            }))
          } catch (sI) {
            gI("Failed to request instream player", sI)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);