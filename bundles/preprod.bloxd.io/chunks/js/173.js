export const id = 173;
export const ids = [173];
export const modules = {
  8544: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      AdsenseForGamesSdkAdaptor: () => AF
    });
    var KF = IF(1579),
      sF = IF(1373);
    class AF extends KF.c {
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
        }), await (0, sF.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new AF
      }
      playVideoAd(FF, cF) {
        console.log("playPreroll requested");
        let IF = !1;
        const KF = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), IF = !0, FF()
        }), 3e3);
        window.adBreak({
          type: "video_start" === cF ? "start" : "next",
          name: cF,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(KF), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: cF => {
            console.log("adBreakDone called", cF), clearTimeout(KF), IF || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), FF())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);