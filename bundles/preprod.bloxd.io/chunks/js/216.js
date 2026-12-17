export const id = 216;
export const ids = [216];
export const modules = {
  10241: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      AdsenseForGamesSdkAdaptor: () => HO
    });
    var TO = MO(1774),
      SO = MO(1476);
    class HO extends TO.d {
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
        }), await (0, SO.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new HO
      }
      playVideoAd(OO, DO) {
        console.log("playPreroll requested");
        let MO = !1;
        const TO = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), MO = !0, OO()
        }), 3e3);
        window.adBreak({
          type: "video_start" === DO ? "start" : "next",
          name: DO,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(TO), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: DO => {
            console.log("adBreakDone called", DO), clearTimeout(TO), MO || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), OO())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);