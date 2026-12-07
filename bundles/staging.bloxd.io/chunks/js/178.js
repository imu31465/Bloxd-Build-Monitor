export const id = 178;
export const ids = [178];
export const modules = {
  8823: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      AditudeSdkAdaptor: () => bx
    });
    var Zx = gx(1622),
      Px = gx(1412);
    const Ux = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class bx extends Zx.d {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Px.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new bx
      }
      playVideoAd(xx, px) {
        this.playVideoOrRewarded("video", xx, xx)
      }
      playRewarded(xx, px) {
        this.playVideoOrRewarded("rewarded", xx, px)
      }
      renderBanner(xx) {
        const px = this.getBaseDivId(xx.adId, xx.width, xx.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: xx.divId,
            baseDivId: px
          }])
        }))
      }
      getBaseDivId(xx, px, gx) {
        return `pb-slot-bloxdio-${px}-${gx}${xx>1?`-${xx}`:""}`
      }
      playVideoOrRewarded(xx, px, gx) {
        var Zx;
        let Px = !1;
        const bx = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Px = !0
          },
          Fx = (xx, px) => {
            console.error(`AD: Error while playing Aditude video ad: ${xx}:`, px), bx(), gx()
          };
        if (console.log(`AD: Requesting Aditude ${xx} ad`), void 0 === (null === (Zx = window.tude) || void 0 === Zx ? void 0 : Zx.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${xx} ad playing`), void Fx("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: Ux[xx],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((gx => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), gx.on("playerClose", ((gx, Zx) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${xx} ad`), bx(), px()
              })).on("adPrefetchError", ((xx, px) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Fx("Prefetch error", px)
              })).on("adError", ((xx, px) => {
                console.log("AD: Inside Aditude player.on adError"), Fx("Generic error", px)
              }));
              const Zx = xx => {
                setTimeout((() => {
                  Px || gx.setVideoVolume(.5)
                }), xx)
              };
              Zx(500), Zx(1e3), Zx(1500), Zx(2e3)
            })).catch((xx => {
              Fx("Error occurred while requesting instream player", xx)
            }))
          } catch (gx) {
            Fx("Failed to request instream player", gx)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);