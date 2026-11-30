export const id = 171;
export const ids = [171];
export const modules = {
  8007: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      AditudeSdkAdaptor: () => AC
    });
    var oC = lC(1532),
      aC = lC(1290);
    const PC = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class AC extends oC.c {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, aC.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new AC
      }
      playVideoAd(CC, DC) {
        this.playVideoOrRewarded("video", CC, CC)
      }
      playRewarded(CC, DC) {
        this.playVideoOrRewarded("rewarded", CC, DC)
      }
      renderBanner(CC) {
        const DC = this.getBaseDivId(CC.adId, CC.width, CC.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: CC.divId,
            baseDivId: DC
          }])
        }))
      }
      getBaseDivId(CC, DC, lC) {
        return `pb-slot-bloxdio-${DC}-${lC}${CC>1?`-${CC}`:""}`
      }
      playVideoOrRewarded(CC, DC, lC) {
        var oC;
        let aC = !1;
        const AC = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", aC = !0
          },
          KC = (CC, DC) => {
            console.error(`AD: Error while playing Aditude video ad: ${CC}:`, DC), AC(), lC()
          };
        if (console.log(`AD: Requesting Aditude ${CC} ad`), void 0 === (null === (oC = window.tude) || void 0 === oC ? void 0 : oC.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${CC} ad playing`), void KC("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: PC[CC],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((lC => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), lC.on("playerClose", ((lC, oC) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${CC} ad`), AC(), DC()
              })).on("adPrefetchError", ((CC, DC) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), KC("Prefetch error", DC)
              })).on("adError", ((CC, DC) => {
                console.log("AD: Inside Aditude player.on adError"), KC("Generic error", DC)
              }));
              const oC = CC => {
                setTimeout((() => {
                  aC || lC.setVideoVolume(.5)
                }), CC)
              };
              oC(500), oC(1e3), oC(1500), oC(2e3)
            })).catch((CC => {
              KC("Error occurred while requesting instream player", CC)
            }))
          } catch (lC) {
            KC("Failed to request instream player", lC)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);