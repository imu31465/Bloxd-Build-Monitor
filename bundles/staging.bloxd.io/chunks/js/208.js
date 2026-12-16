export const id = 208;
export const ids = [208];
export const modules = {
  10049: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      AdsenseForGamesSdkAdaptor: () => mI
    });
    var pI = iI(1827),
      rI = iI(1553);
    class mI extends pI.e {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(II) {
          window.adsbygoogle.push(II)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, rI.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new mI
      }
      playVideoAd(II, JI) {
        console.log("playPreroll requested");
        let iI = !1;
        const pI = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), iI = !0, II()
        }), 3e3);
        window.adBreak({
          type: "video_start" === JI ? "start" : "next",
          name: JI,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(pI), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: JI => {
            console.log("adBreakDone called", JI), clearTimeout(pI), iI || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), II())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);