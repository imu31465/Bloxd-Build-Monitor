export const id = 174;
export const ids = [174];
export const modules = {
  7936: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      AdsenseForGamesSdkAdaptor: () => Ee
    });
    var Be = Pe(1548),
      fe = Pe(1333);
    class Ee extends Be.e {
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
        }), await (0, fe.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Ee
      }
      playVideoAd(ee, Me) {
        console.log("playPreroll requested");
        let Pe = !1;
        const Be = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Pe = !0, ee()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Me ? "start" : "next",
          name: Me,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Be), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Me => {
            console.log("adBreakDone called", Me), clearTimeout(Be), Pe || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), ee())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);