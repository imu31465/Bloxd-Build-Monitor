export const id = 177;
export const ids = [177];
export const modules = {
  9225: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      AdsenseForGamesSdkAdaptor: () => VN
    });
    var tN = eN(1641),
      ON = eN(1416);
    class VN extends tN.d {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(NN) {
          window.adsbygoogle.push(NN)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, ON.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new VN
      }
      playVideoAd(NN, nN) {
        console.log("playPreroll requested");
        let eN = !1;
        const tN = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), eN = !0, NN()
        }), 3e3);
        window.adBreak({
          type: "video_start" === nN ? "start" : "next",
          name: nN,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(tN), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: nN => {
            console.log("adBreakDone called", nN), clearTimeout(tN), eN || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), NN())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);