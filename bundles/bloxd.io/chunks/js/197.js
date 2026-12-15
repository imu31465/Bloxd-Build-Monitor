export const id = 197;
export const ids = [197];
export const modules = {
  9369: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      AditudeSdkAdaptor: () => nO
    });
    var kO = EO(1608),
      LO = EO(1339);
    const zO = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class nO extends kO.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, LO.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new nO
      }
      playVideoAd(OO, yO) {
        this.playVideoOrRewarded("video", OO, OO)
      }
      playRewarded(OO, yO) {
        this.playVideoOrRewarded("rewarded", OO, yO)
      }
      renderBanner(OO) {
        const yO = this.getBaseDivId(OO.adId, OO.width, OO.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: OO.divId,
            baseDivId: yO
          }])
        }))
      }
      getBaseDivId(OO, yO, EO) {
        return `pb-slot-bloxdio-${yO}-${EO}${OO>1?`-${OO}`:""}`
      }
      playVideoOrRewarded(OO, yO, EO) {
        var kO;
        let LO = !1;
        const nO = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", LO = !0
          },
          dO = (OO, yO) => {
            console.error(`AD: Error while playing Aditude video ad: ${OO}:`, yO), nO(), EO()
          };
        if (console.log(`AD: Requesting Aditude ${OO} ad`), void 0 === (null === (kO = window.tude) || void 0 === kO ? void 0 : kO.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${OO} ad playing`), void dO("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: zO[OO],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((EO => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), EO.on("playerClose", ((EO, kO) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${OO} ad`), nO(), yO()
              })).on("adPrefetchError", ((OO, yO) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), dO("Prefetch error", yO)
              })).on("adError", ((OO, yO) => {
                console.log("AD: Inside Aditude player.on adError"), dO("Generic error", yO)
              }));
              const kO = OO => {
                setTimeout((() => {
                  LO || EO.setVideoVolume(.5)
                }), OO)
              };
              kO(500), kO(1e3), kO(1500), kO(2e3)
            })).catch((OO => {
              dO("Error occurred while requesting instream player", OO)
            }))
          } catch (EO) {
            dO("Failed to request instream player", EO)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);