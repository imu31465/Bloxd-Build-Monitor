export const id = 173;
export const ids = [173];
export const modules = {
  8673: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      AdsenseForGamesSdkAdaptor: () => Es
    });
    var ks = ts(1614),
      os = ts(1407);
    class Es extends ks.e {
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
        }), await (0, os.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Es
      }
      playVideoAd(ss, Cs) {
        console.log("playPreroll requested");
        let ts = !1;
        const ks = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), ts = !0, ss()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Cs ? "start" : "next",
          name: Cs,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(ks), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Cs => {
            console.log("adBreakDone called", Cs), clearTimeout(ks), ts || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ss())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);