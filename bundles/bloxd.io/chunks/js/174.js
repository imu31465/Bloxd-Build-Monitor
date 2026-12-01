export const id = 174;
export const ids = [174];
export const modules = {
  8025: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      AdsenseForGamesSdkAdaptor: () => Kr
    });
    var pr = tr(1508),
      sr = tr(1293);
    class Kr extends pr.d {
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
        }), await (0, sr.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Kr
      }
      playVideoAd(rr, Lr) {
        console.log("playPreroll requested");
        let tr = !1;
        const pr = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), tr = !0, rr()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Lr ? "start" : "next",
          name: Lr,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(pr), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Lr => {
            console.log("adBreakDone called", Lr), clearTimeout(pr), tr || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), rr())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);