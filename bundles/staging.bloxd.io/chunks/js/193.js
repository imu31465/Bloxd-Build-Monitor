export const id = 193;
export const ids = [193];
export const modules = {
  9196: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      AdsenseForGamesSdkAdaptor: () => vx
    });
    var Kx = Hx(1639),
      rx = Hx(1369);
    class vx extends Kx.d {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(xx) {
          window.adsbygoogle.push(xx)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, rx.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new vx
      }
      playVideoAd(xx, Ex) {
        console.log("playPreroll requested");
        let Hx = !1;
        const Kx = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Hx = !0, xx()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Ex ? "start" : "next",
          name: Ex,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Kx), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Ex => {
            console.log("adBreakDone called", Ex), clearTimeout(Kx), Hx || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), xx())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);