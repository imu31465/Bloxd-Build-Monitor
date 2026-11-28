export const id = 174;
export const ids = [174];
export const modules = {
  7824: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      AdsenseForGamesSdkAdaptor: () => nJ
    });
    var eJ = cJ(1382),
      sJ = cJ(1191);
    class nJ extends eJ.e {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(JJ) {
          window.adsbygoogle.push(JJ)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, sJ.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new nJ
      }
      playVideoAd(JJ, ZJ) {
        console.log("playPreroll requested");
        let cJ = !1;
        const eJ = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), cJ = !0, JJ()
        }), 3e3);
        window.adBreak({
          type: "video_start" === ZJ ? "start" : "next",
          name: ZJ,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(eJ), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: ZJ => {
            console.log("adBreakDone called", ZJ), clearTimeout(eJ), cJ || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), JJ())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);