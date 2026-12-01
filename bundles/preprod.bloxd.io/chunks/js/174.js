export const id = 174;
export const ids = [174];
export const modules = {
  8087: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      AdsenseForGamesSdkAdaptor: () => vF
    });
    var HF = pF(1516),
      oF = pF(1291);
    class vF extends HF.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(FF) {
          window.adsbygoogle.push(FF)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, oF.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new vF
      }
      playVideoAd(FF, jF) {
        console.log("playPreroll requested");
        let pF = !1;
        const HF = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), pF = !0, FF()
        }), 3e3);
        window.adBreak({
          type: "video_start" === jF ? "start" : "next",
          name: jF,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(HF), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: jF => {
            console.log("adBreakDone called", jF), clearTimeout(HF), pF || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), FF())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);