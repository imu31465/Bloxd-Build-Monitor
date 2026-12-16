export const id = 208;
export const ids = [208];
export const modules = {
  9805: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      AdsenseForGamesSdkAdaptor: () => uw
    });
    var Fw = Uw(1775),
      Dw = Uw(1512);
    class uw extends Fw.d {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ww) {
          window.adsbygoogle.push(ww)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Dw.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new uw
      }
      playVideoAd(ww, Pw) {
        console.log("playPreroll requested");
        let Uw = !1;
        const Fw = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Uw = !0, ww()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Pw ? "start" : "next",
          name: Pw,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Fw), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Pw => {
            console.log("adBreakDone called", Pw), clearTimeout(Fw), Uw || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ww())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);