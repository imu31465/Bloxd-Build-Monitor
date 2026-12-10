export const id = 187;
export const ids = [187];
export const modules = {
  8912: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      AdsenseForGamesSdkAdaptor: () => Lf
    });
    var bf = If(1626),
      ef = If(1351);
    class Lf extends bf.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ff) {
          window.adsbygoogle.push(ff)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, ef.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Lf
      }
      playVideoAd(ff, tf) {
        console.log("playPreroll requested");
        let If = !1;
        const bf = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), If = !0, ff()
        }), 3e3);
        window.adBreak({
          type: "video_start" === tf ? "start" : "next",
          name: tf,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(bf), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: tf => {
            console.log("adBreakDone called", tf), clearTimeout(bf), If || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ff())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);