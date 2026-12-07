export const id = 177;
export const ids = [177];
export const modules = {
  8815: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      AdsenseForGamesSdkAdaptor: () => Ux
    });
    var Zx = gx(1622),
      Px = gx(1412);
    class Ux extends Zx.d {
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
        }), await (0, Px.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Ux
      }
      playVideoAd(xx, px) {
        console.log("playPreroll requested");
        let gx = !1;
        const Zx = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), gx = !0, xx()
        }), 3e3);
        window.adBreak({
          type: "video_start" === px ? "start" : "next",
          name: px,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Zx), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: px => {
            console.log("adBreakDone called", px), clearTimeout(Zx), gx || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), xx())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);