export const id = 216;
export const ids = [216];
export const modules = {
  10411: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      AdsenseForGamesSdkAdaptor: () => ye
    });
    var Me = Ne(1811),
      qe = Ne(1515);
    class ye extends Me.e {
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
        }), await (0, qe.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new ye
      }
      playVideoAd(ee, Pe) {
        console.log("playPreroll requested");
        let Ne = !1;
        const Me = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Ne = !0, ee()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Pe ? "start" : "next",
          name: Pe,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Me), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Pe => {
            console.log("adBreakDone called", Pe), clearTimeout(Me), Ne || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ee())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);