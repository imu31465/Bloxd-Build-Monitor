export const id = 204;
export const ids = [204];
export const modules = {
  9679: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      AditudeSdkAdaptor: () => xD
    });
    var kD = FD(1717),
      sD = FD(1438);
    const UD = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class xD extends kD.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, sD.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new xD
      }
      playVideoAd(DD, JD) {
        this.playVideoOrRewarded("video", DD, DD)
      }
      playRewarded(DD, JD) {
        this.playVideoOrRewarded("rewarded", DD, JD)
      }
      renderBanner(DD) {
        const JD = this.getBaseDivId(DD.adId, DD.width, DD.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: DD.divId,
            baseDivId: JD
          }])
        }))
      }
      getBaseDivId(DD, JD, FD) {
        return `pb-slot-bloxdio-${JD}-${FD}${DD>1?`-${DD}`:""}`
      }
      playVideoOrRewarded(DD, JD, FD) {
        var kD;
        let sD = !1;
        const xD = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", sD = !0
          },
          dD = (DD, JD) => {
            console.error(`AD: Error while playing Aditude video ad: ${DD}:`, JD), xD(), FD()
          };
        if (console.log(`AD: Requesting Aditude ${DD} ad`), void 0 === (null === (kD = window.tude) || void 0 === kD ? void 0 : kD.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${DD} ad playing`), void dD("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: UD[DD],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((FD => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), FD.on("playerClose", ((FD, kD) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${DD} ad`), xD(), JD()
              })).on("adPrefetchError", ((DD, JD) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), dD("Prefetch error", JD)
              })).on("adError", ((DD, JD) => {
                console.log("AD: Inside Aditude player.on adError"), dD("Generic error", JD)
              }));
              const kD = DD => {
                setTimeout((() => {
                  sD || FD.setVideoVolume(.5)
                }), DD)
              };
              kD(500), kD(1e3), kD(1500), kD(2e3)
            })).catch((DD => {
              dD("Error occurred while requesting instream player", DD)
            }))
          } catch (FD) {
            dD("Failed to request instream player", FD)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);