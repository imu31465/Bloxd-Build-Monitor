export const id = 170;
export const ids = [170];
export const modules = {
  8064: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      AdsenseForGamesSdkAdaptor: () => hx
    });
    var rx = Ox(1597),
      Kx = Ox(1342);
    class hx extends rx.b {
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
        }), await (0, Kx.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new hx
      }
      playVideoAd(xx, Hx) {
        console.log("playPreroll requested");
        let Ox = !1;
        const rx = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Ox = !0, xx()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Hx ? "start" : "next",
          name: Hx,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(rx), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Hx => {
            console.log("adBreakDone called", Hx), clearTimeout(rx), Ox || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), xx())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);