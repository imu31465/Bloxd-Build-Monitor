export const id = 170;
export const ids = [170];
export const modules = {
  8e3: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      AdsenseForGamesSdkAdaptor: () => PC
    });
    var oC = lC(1532),
      aC = lC(1290);
    class PC extends oC.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(CC) {
          window.adsbygoogle.push(CC)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, aC.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new PC
      }
      playVideoAd(CC, DC) {
        console.log("playPreroll requested");
        let lC = !1;
        const oC = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), lC = !0, CC()
        }), 3e3);
        window.adBreak({
          type: "video_start" === DC ? "start" : "next",
          name: DC,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(oC), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: DC => {
            console.log("adBreakDone called", DC), clearTimeout(oC), lC || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), CC())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);