export const id = 173;
export const ids = [173];
export const modules = {
  8403: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      AdsenseForGamesSdkAdaptor: () => gU
    });
    var tU = FU(1643),
      aU = FU(1398);
    class gU extends tU.c {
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
        }), await (0, aU.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new gU
      }
      playVideoAd(UU, uU) {
        console.log("playPreroll requested");
        let FU = !1;
        const tU = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), FU = !0, UU()
        }), 3e3);
        window.adBreak({
          type: "video_start" === uU ? "start" : "next",
          name: uU,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(tU), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: uU => {
            console.log("adBreakDone called", uU), clearTimeout(tU), FU || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), UU())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);