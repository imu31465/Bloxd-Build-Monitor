export const id = 170;
export const ids = [170];
export const modules = {
  7914: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      AdsenseForGamesSdkAdaptor: () => Ds
    });
    var Ts = fs(1459),
      ws = fs(1237);
    class Ds extends Ts.b {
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
        }), await (0, ws.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Ds
      }
      playVideoAd(ss, Qs) {
        console.log("playPreroll requested");
        let fs = !1;
        const Ts = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), fs = !0, ss()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Qs ? "start" : "next",
          name: Qs,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Ts), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Qs => {
            console.log("adBreakDone called", Qs), clearTimeout(Ts), fs || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ss())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);