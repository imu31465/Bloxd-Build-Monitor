export const id = 217;
export const ids = [217];
export const modules = {
  10244: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      AditudeSdkAdaptor: () => IO
    });
    var TO = MO(1774),
      SO = MO(1476);
    const HO = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class IO extends TO.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, SO.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new IO
      }
      playVideoAd(OO, DO) {
        this.playVideoOrRewarded("video", OO, OO)
      }
      playRewarded(OO, DO) {
        this.playVideoOrRewarded("rewarded", OO, DO)
      }
      renderBanner(OO) {
        const DO = this.getBaseDivId(OO.adId, OO.width, OO.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: OO.divId,
            baseDivId: DO
          }])
        }))
      }
      getBaseDivId(OO, DO, MO) {
        return `pb-slot-bloxdio-${DO}-${MO}${OO>1?`-${OO}`:""}`
      }
      playVideoOrRewarded(OO, DO, MO) {
        var TO;
        let SO = !1;
        const IO = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", SO = !0
          },
          uO = (OO, DO) => {
            console.error(`AD: Error while playing Aditude video ad: ${OO}:`, DO), IO(), MO()
          };
        if (console.log(`AD: Requesting Aditude ${OO} ad`), void 0 === (null === (TO = window.tude) || void 0 === TO ? void 0 : TO.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${OO} ad playing`), void uO("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: HO[OO],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((MO => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), MO.on("playerClose", ((MO, TO) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${OO} ad`), IO(), DO()
              })).on("adPrefetchError", ((OO, DO) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), uO("Prefetch error", DO)
              })).on("adError", ((OO, DO) => {
                console.log("AD: Inside Aditude player.on adError"), uO("Generic error", DO)
              }));
              const TO = OO => {
                setTimeout((() => {
                  SO || MO.setVideoVolume(.5)
                }), OO)
              };
              TO(500), TO(1e3), TO(1500), TO(2e3)
            })).catch((OO => {
              uO("Error occurred while requesting instream player", OO)
            }))
          } catch (MO) {
            uO("Failed to request instream player", MO)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);