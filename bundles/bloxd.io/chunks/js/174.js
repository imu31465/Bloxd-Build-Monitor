export const id = 174;
export const ids = [174];
export const modules = {
  7735: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      AdsenseForGamesSdkAdaptor: () => nX
    });
    var fX = CX(1451),
      aX = CX(1262);
    class nX extends fX.e {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(XX) {
          window.adsbygoogle.push(XX)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, aX.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new nX
      }
      playVideoAd(XX, RX) {
        console.log("playPreroll requested");
        let CX = !1;
        const fX = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), CX = !0, XX()
        }), 3e3);
        window.adBreak({
          type: "video_start" === RX ? "start" : "next",
          name: RX,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(fX), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: RX => {
            console.log("adBreakDone called", RX), clearTimeout(fX), CX || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), XX())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);