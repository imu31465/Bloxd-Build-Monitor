export const id = 209;
export const ids = [209];
export const modules = {
  9811: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      AditudeSdkAdaptor: () => jw
    });
    var Fw = Uw(1775),
      Dw = Uw(1512);
    const uw = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class jw extends Fw.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Dw.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new jw
      }
      playVideoAd(ww, Pw) {
        this.playVideoOrRewarded("video", ww, ww)
      }
      playRewarded(ww, Pw) {
        this.playVideoOrRewarded("rewarded", ww, Pw)
      }
      renderBanner(ww) {
        const Pw = this.getBaseDivId(ww.adId, ww.width, ww.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: ww.divId,
            baseDivId: Pw
          }])
        }))
      }
      getBaseDivId(ww, Pw, Uw) {
        return `pb-slot-bloxdio-${Pw}-${Uw}${ww>1?`-${ww}`:""}`
      }
      playVideoOrRewarded(ww, Pw, Uw) {
        var Fw;
        let Dw = !1;
        const jw = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Dw = !0
          },
          pw = (ww, Pw) => {
            console.error(`AD: Error while playing Aditude video ad: ${ww}:`, Pw), jw(), Uw()
          };
        if (console.log(`AD: Requesting Aditude ${ww} ad`), void 0 === (null === (Fw = window.tude) || void 0 === Fw ? void 0 : Fw.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ww} ad playing`), void pw("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: uw[ww],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Uw => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Uw.on("playerClose", ((Uw, Fw) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ww} ad`), jw(), Pw()
              })).on("adPrefetchError", ((ww, Pw) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), pw("Prefetch error", Pw)
              })).on("adError", ((ww, Pw) => {
                console.log("AD: Inside Aditude player.on adError"), pw("Generic error", Pw)
              }));
              const Fw = ww => {
                setTimeout((() => {
                  Dw || Uw.setVideoVolume(.5)
                }), ww)
              };
              Fw(500), Fw(1e3), Fw(1500), Fw(2e3)
            })).catch((ww => {
              pw("Error occurred while requesting instream player", ww)
            }))
          } catch (Uw) {
            pw("Failed to request instream player", Uw)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);