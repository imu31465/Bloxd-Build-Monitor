export const id = 178;
export const ids = [178];
export const modules = {
  8787: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      AdsenseForGamesSdkAdaptor: () => ae
    });
    var le = je(1622),
      Me = je(1384);
    class ae extends le.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ee) {
          window.adsbygoogle.push(ee)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Me.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new ae
      }
      playVideoAd(ee, Qe) {
        console.log("playPreroll requested");
        let je = !1;
        const le = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), je = !0, ee()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Qe ? "start" : "next",
          name: Qe,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(le), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Qe => {
            console.log("adBreakDone called", Qe), clearTimeout(le), je || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ee())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);