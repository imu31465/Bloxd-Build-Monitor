export const id = 196;
export const ids = [196];
export const modules = {
  9605: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      AdsenseForGamesSdkAdaptor: () => vY
    });
    var lY = bY(1763),
      HY = bY(1497);
    class vY extends lY.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(YY) {
          window.adsbygoogle.push(YY)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, HY.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new vY
      }
      playVideoAd(YY, QY) {
        console.log("playPreroll requested");
        let bY = !1;
        const lY = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), bY = !0, YY()
        }), 3e3);
        window.adBreak({
          type: "video_start" === QY ? "start" : "next",
          name: QY,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(lY), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: QY => {
            console.log("adBreakDone called", QY), clearTimeout(lY), bY || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), YY())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);