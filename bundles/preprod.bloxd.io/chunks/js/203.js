export const id = 203;
export const ids = [203];
export const modules = {
  9675: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      AdsenseForGamesSdkAdaptor: () => UD
    });
    var kD = FD(1717),
      sD = FD(1438);
    class UD extends kD.d {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(DD) {
          window.adsbygoogle.push(DD)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, sD.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new UD
      }
      playVideoAd(DD, JD) {
        console.log("playPreroll requested");
        let FD = !1;
        const kD = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), FD = !0, DD()
        }), 3e3);
        window.adBreak({
          type: "video_start" === JD ? "start" : "next",
          name: JD,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(kD), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: JD => {
            console.log("adBreakDone called", JD), clearTimeout(kD), FD || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), DD())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);