export const id = 216;
export const ids = [216];
export const modules = {
  10291: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      AdsenseForGamesSdkAdaptor: () => Qk
    });
    var rk = jk(1796),
      Yk = jk(1516);
    class Qk extends rk.c {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(kk) {
          window.adsbygoogle.push(kk)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Yk.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Qk
      }
      playVideoAd(kk, Rk) {
        console.log("playPreroll requested");
        let jk = !1;
        const rk = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), jk = !0, kk()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Rk ? "start" : "next",
          name: Rk,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(rk), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Rk => {
            console.log("adBreakDone called", Rk), clearTimeout(rk), jk || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), kk())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);