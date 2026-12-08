export const id = 178;
export const ids = [178];
export const modules = {
  8838: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      AdsenseForGamesSdkAdaptor: () => sP
    });
    var AP = RP(1635),
      fP = RP(1409);
    class sP extends AP.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(PP) {
          window.adsbygoogle.push(PP)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, fP.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new sP
      }
      playVideoAd(PP, JP) {
        console.log("playPreroll requested");
        let RP = !1;
        const AP = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), RP = !0, PP()
        }), 3e3);
        window.adBreak({
          type: "video_start" === JP ? "start" : "next",
          name: JP,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(AP), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: JP => {
            console.log("adBreakDone called", JP), clearTimeout(AP), RP || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), PP())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);