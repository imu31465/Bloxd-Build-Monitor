export const id = 177;
export const ids = [177];
export const modules = {
  8774: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      AdsenseForGamesSdkAdaptor: () => Hb
    });
    var Yb = Qb(1669),
      Vb = Qb(1452);
    class Hb extends Yb.e {
      constructor() {
        super(), this.name = "adsense"
      }
      static async setup() {
        return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(bb) {
          window.adsbygoogle.push(bb)
        }, window.adConfig({
          preloadAdBreaks: "on",
          sound: "on",
          onReady: () => {
            console.log("adsense for games ready")
          }
        }), await (0, Vb.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
          "data-ad-client": "ca-pub-5991928098122027",
          "data-ad-frequency-hint": "120s",
          type: "text/javascript"
        }), console.log("Loaded adsense for games"), new Hb
      }
      playVideoAd(bb, Lb) {
        console.log("playPreroll requested");
        let Qb = !1;
        const Yb = setTimeout((() => {
          console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Qb = !0, bb()
        }), 3e3);
        window.adBreak({
          type: "video_start" === Lb ? "start" : "next",
          name: Lb,
          beforeAd: () => {
            console.log("beforeAd called"), clearTimeout(Yb), window.adStartSoPause(null, {
              preventMovement: !0
            })
          },
          afterAd: () => {
            console.log("afterAd called"), window.adCompleteSoResume()
          },
          adBreakDone: Lb => {
            console.log("adBreakDone called", Lb), clearTimeout(Yb), Qb || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), bb())
          }
        })
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);