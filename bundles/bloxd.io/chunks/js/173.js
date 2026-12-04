export const id = 173;
export const ids = [173];
export const modules = {
  8521: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      AdsenseForGamesSdkAdaptor: () => Gs
    });
    var fs = xs(1613),
      Bs = xs(1403);
    class Gs extends fs.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ss) {
          window.adsbygoogle.push(ss)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Bs.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Gs
      }
      playVideoAd(ss, ds) {
        console.log("playPreroll requested");
        let xs = !1;
        const fs = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), xs = !0, ss()
        }), 3e3);
        window.adBreak({
          type: "video_start" === ds ? "start" : "next",
          name: ds,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(fs), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: ds => {
            console.log("adBreakDone called", ds), clearTimeout(fs), xs || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ss())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);