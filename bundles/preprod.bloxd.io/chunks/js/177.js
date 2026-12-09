export const id = 177;
export const ids = [177];
export const modules = {
  9111: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      AdsenseForGamesSdkAdaptor: () => At
    });
    var Lt = ht(1608),
      Rt = ht(1398);
    class At extends Lt.c {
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
        }), await (0, Rt.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new At
      }
      playVideoAd(tt, pt) {
        console.log("playPreroll requested");
        let ht = !1;
        const Lt = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), ht = !0, tt()
        }), 3e3);
        window.adBreak({
          type: "video_start" === pt ? "start" : "next",
          name: pt,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Lt), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: pt => {
            console.log("adBreakDone called", pt), clearTimeout(Lt), ht || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), tt())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);