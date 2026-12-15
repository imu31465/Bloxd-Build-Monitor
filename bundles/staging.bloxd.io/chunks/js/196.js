export const id = 196;
export const ids = [196];
export const modules = {
  9361: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      AdsenseForGamesSdkAdaptor: () => zO
    });
    var kO = EO(1608),
      LO = EO(1339);
    class zO extends kO.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(OO) {
          window.adsbygoogle.push(OO)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, LO.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new zO
      }
      playVideoAd(OO, yO) {
        console.log("playPreroll requested");
        let EO = !1;
        const kO = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), EO = !0, OO()
        }), 3e3);
        window.adBreak({
          type: "video_start" === yO ? "start" : "next",
          name: yO,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(kO), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: yO => {
            console.log("adBreakDone called", yO), clearTimeout(kO), EO || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), OO())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);