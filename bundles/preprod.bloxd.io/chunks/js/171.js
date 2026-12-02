export const id = 171;
export const ids = [171];
export const modules = {
  8234: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      AdsenseForGamesSdkAdaptor: () => fV
    });
    var tV = PV(1553),
      pV = PV(1319);
    class fV extends tV.e {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(VV) {
          window.adsbygoogle.push(VV)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, pV.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new fV
      }
      playVideoAd(VV, XV) {
        console.log("playPreroll requested");
        let PV = !1;
        const tV = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), PV = !0, VV()
        }), 3e3);
        window.adBreak({
          type: "video_start" === XV ? "start" : "next",
          name: XV,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(tV), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: XV => {
            console.log("adBreakDone called", XV), clearTimeout(tV), PV || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), VV())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);