export const id = 174;
export const ids = [174];
export const modules = {
  7709: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      AdsenseForGamesSdkAdaptor: () => Kt
    });
    var dt = bt(1399),
      qt = bt(1195);
    class Kt extends dt.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(tt) {
          window.adsbygoogle.push(tt)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, qt.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Kt
      }
      playVideoAd(tt, jt) {
        console.log("playPreroll requested");
        let bt = !1;
        const dt = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), bt = !0, tt()
        }), 3e3);
        window.adBreak({
          type: "video_start" === jt ? "start" : "next",
          name: jt,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(dt), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: jt => {
            console.log("adBreakDone called", jt), clearTimeout(dt), bt || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), tt())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);