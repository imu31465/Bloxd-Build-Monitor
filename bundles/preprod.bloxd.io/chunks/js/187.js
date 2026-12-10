export const id = 187;
export const ids = [187];
export const modules = {
  8993: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      AdsenseForGamesSdkAdaptor: () => Vr
    });
    var mr = or(1579),
      xr = or(1310);
    class Vr extends mr.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(rr) {
          window.adsbygoogle.push(rr)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, xr.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Vr
      }
      playVideoAd(rr, Wr) {
        console.log("playPreroll requested");
        let or = !1;
        const mr = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), or = !0, rr()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Wr ? "start" : "next",
          name: Wr,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(mr), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Wr => {
            console.log("adBreakDone called", Wr), clearTimeout(mr), or || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), rr())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);