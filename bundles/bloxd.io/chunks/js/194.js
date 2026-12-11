export const id = 194;
export const ids = [194];
export const modules = {
  9201: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      AditudeSdkAdaptor: () => Bx
    });
    var Kx = Hx(1639),
      rx = Hx(1369);
    const vx = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class Bx extends Kx.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, rx.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Bx
      }
      playVideoAd(xx, Ex) {
        this.playVideoOrRewarded("video", xx, xx)
      }
      playRewarded(xx, Ex) {
        this.playVideoOrRewarded("rewarded", xx, Ex)
      }
      renderBanner(xx) {
        const Ex = this.getBaseDivId(xx.adId, xx.width, xx.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: xx.divId,
            baseDivId: Ex
          }])
        }))
      }
      getBaseDivId(xx, Ex, Hx) {
        return `pb-slot-bloxdio-${Ex}-${Hx}${xx>1?`-${xx}`:""}`
      }
      playVideoOrRewarded(xx, Ex, Hx) {
        var Kx;
        let rx = !1;
        const Bx = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", rx = !0
          },
          ox = (xx, Ex) => {
            console.error(`AD: Error while playing Aditude video ad: ${xx}:`, Ex), Bx(), Hx()
          };
        if (console.log(`AD: Requesting Aditude ${xx} ad`), void 0 === (null === (Kx = window.tude) || void 0 === Kx ? void 0 : Kx.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${xx} ad playing`), void ox("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: vx[xx],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Hx => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Hx.on("playerClose", ((Hx, Kx) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${xx} ad`), Bx(), Ex()
              })).on("adPrefetchError", ((xx, Ex) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), ox("Prefetch error", Ex)
              })).on("adError", ((xx, Ex) => {
                console.log("AD: Inside Aditude player.on adError"), ox("Generic error", Ex)
              }));
              const Kx = xx => {
                setTimeout((() => {
                  rx || Hx.setVideoVolume(.5)
                }), xx)
              };
              Kx(500), Kx(1e3), Kx(1500), Kx(2e3)
            })).catch((xx => {
              ox("Error occurred while requesting instream player", xx)
            }))
          } catch (Hx) {
            ox("Failed to request instream player", Hx)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);