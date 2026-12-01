export const id = 175;
export const ids = [175];
export const modules = {
  7940: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      AditudeSdkAdaptor: () => Ne
    });
    var Be = Pe(1548),
      fe = Pe(1333);
    const Ee = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Ne extends Be.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, fe.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Ne
      }
      playVideoAd(ee, Me) {
        this.playVideoOrRewarded("video", ee, ee)
      }
      playRewarded(ee, Me) {
        this.playVideoOrRewarded("rewarded", ee, Me)
      }
      renderBanner(ee) {
        const Me = this.getBaseDivId(ee.adId, ee.width, ee.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ee.divId,
            baseDivId: Me
          }])
        }))
      }
      getBaseDivId(ee, Me, Pe) {
        return `pb-slot-bloxdio-${Me}-${Pe}${ee>1?`-${ee}`:""}`
      }
      playVideoOrRewarded(ee, Me, Pe) {
        var Be;
        let fe = !1;
        const Ne = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", fe = !0
          },
          Qe = (ee, Me) => {
            console.error(`AD: Error while playing Aditude video ad: ${ee}:`, Me), Ne(), Pe()
          };
        if (console.log(`AD: Requesting Aditude ${ee} ad`), void 0 === (null === (Be = window.tude) || void 0 === Be ? void 0 : Be.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ee} ad playing`), void Qe("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Ee[ee],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Pe => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Pe.on("playerClose", ((Pe, Be) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ee} ad`), Ne(), Me()
              })).on("adPrefetchError", ((ee, Me) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Qe("Prefetch error", Me)
              })).on("adError", ((ee, Me) => {
                console.log("AD: Inside Aditude player.on adError"), Qe("Generic error", Me)
              }));
              const Be = ee => {
                setTimeout((() => {
                  fe || Pe.setVideoVolume(.5)
                }), ee)
              };
              Be(500), Be(1e3), Be(1500), Be(2e3)
            })).catch((ee => {
              Qe("Error occurred while requesting instream player", ee)
            }))
          } catch (Pe) {
            Qe("Failed to request instream player", Pe)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);