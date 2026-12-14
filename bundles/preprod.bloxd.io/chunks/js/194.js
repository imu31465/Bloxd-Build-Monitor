export const id = 194;
export const ids = [194];
export const modules = {
  9212: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      AditudeSdkAdaptor: () => xT
    });
    var dT = NT(1698),
      yT = NT(1398);
    const rT = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class xT extends dT.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, yT.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new xT
      }
      playVideoAd(TT, wT) {
        this.playVideoOrRewarded("video", TT, TT)
      }
      playRewarded(TT, wT) {
        this.playVideoOrRewarded("rewarded", TT, wT)
      }
      renderBanner(TT) {
        const wT = this.getBaseDivId(TT.adId, TT.width, TT.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: TT.divId,
            baseDivId: wT
          }])
        }))
      }
      getBaseDivId(TT, wT, NT) {
        return `pb-slot-bloxdio-${wT}-${NT}${TT>1?`-${TT}`:""}`
      }
      playVideoOrRewarded(TT, wT, NT) {
        var dT;
        let yT = !1;
        const xT = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", yT = !0
          },
          YT = (TT, wT) => {
            console.error(`AD: Error while playing Aditude video ad: ${TT}:`, wT), xT(), NT()
          };
        if (console.log(`AD: Requesting Aditude ${TT} ad`), void 0 === (null === (dT = window.tude) || void 0 === dT ? void 0 : dT.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${TT} ad playing`), void YT("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: rT[TT],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((NT => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), NT.on("playerClose", ((NT, dT) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${TT} ad`), xT(), wT()
              })).on("adPrefetchError", ((TT, wT) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), YT("Prefetch error", wT)
              })).on("adError", ((TT, wT) => {
                console.log("AD: Inside Aditude player.on adError"), YT("Generic error", wT)
              }));
              const dT = TT => {
                setTimeout((() => {
                  yT || NT.setVideoVolume(.5)
                }), TT)
              };
              dT(500), dT(1e3), dT(1500), dT(2e3)
            })).catch((TT => {
              YT("Error occurred while requesting instream player", TT)
            }))
          } catch (NT) {
            YT("Failed to request instream player", NT)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);