export const id = 173;
export const ids = [173];
export const modules = {
  8523: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      AdsenseForGamesSdkAdaptor: () => TI
    });
    var WI = sI(1678),
      QI = sI(1448);
    class TI extends WI.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(II) {
          window.adsbygoogle.push(II)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, QI.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new TI
      }
      playVideoAd(II, RI) {
        console.log("playPreroll requested");
        let sI = !1;
        const WI = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), sI = !0, II()
        }), 3e3);
        window.adBreak({
          type: "video_start" === RI ? "start" : "next",
          name: RI,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(WI), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: RI => {
            console.log("adBreakDone called", RI), clearTimeout(WI), sI || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), II())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);