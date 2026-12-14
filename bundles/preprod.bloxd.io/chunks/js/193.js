export const id = 193;
export const ids = [193];
export const modules = {
  9207: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      AdsenseForGamesSdkAdaptor: () => rT
    });
    var dT = NT(1698),
      yT = NT(1398);
    class rT extends dT.e {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(TT) {
          window.adsbygoogle.push(TT)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, yT.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new rT
      }
      playVideoAd(TT, wT) {
        console.log("playPreroll requested");
        let NT = !1;
        const dT = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), NT = !0, TT()
        }), 3e3);
        window.adBreak({
          type: "video_start" === wT ? "start" : "next",
          name: wT,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(dT), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: wT => {
            console.log("adBreakDone called", wT), clearTimeout(dT), NT || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), TT())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);