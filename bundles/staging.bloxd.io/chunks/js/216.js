export const id = 216;
export const ids = [216];
export const modules = {
  10578: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      AdsenseForGamesSdkAdaptor: () => OU
    });
    var nU = eU(1818),
      FU = eU(1507);
    class OU extends nU.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(UU) {
          window.adsbygoogle.push(UU)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, FU.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new OU
      }
      playVideoAd(UU, jU) {
        console.log("playPreroll requested");
        let eU = !1;
        const nU = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), eU = !0, UU()
        }), 3e3);
        window.adBreak({
          type: "video_start" === jU ? "start" : "next",
          name: jU,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(nU), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: jU => {
            console.log("adBreakDone called", jU), clearTimeout(nU), eU || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), UU())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);