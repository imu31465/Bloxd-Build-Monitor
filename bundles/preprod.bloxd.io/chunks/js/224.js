export const id = 224;
export const ids = [224];
export const modules = {
  11356: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      AdsenseForGamesSdkAdaptor: () => Tk
    });
    var Xk = Ck(1801),
      Sk = Ck(1477);
    class Tk extends Xk.b {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(kk) {
          window.adsbygoogle.push(kk)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Sk.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Tk
      }
      playVideoAd(kk, ek) {
        console.log("playPreroll requested");
        let Ck = !1;
        const Xk = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Ck = !0, kk()
        }), 3e3);
        window.adBreak({
          type: "video_start" === ek ? "start" : "next",
          name: ek,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Xk), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: ek => {
            console.log("adBreakDone called", ek), clearTimeout(Xk), Ck || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), kk())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);