export const id = 171;
export const ids = [171];
export const modules = {
  8068: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      AditudeSdkAdaptor: () => cx
    });
    var rx = Ox(1597),
      Kx = Ox(1342);
    const hx = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class cx extends rx.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, Kx.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new cx
      }
      playVideoAd(xx, Hx) {
        this.playVideoOrRewarded("video", xx, xx)
      }
      playRewarded(xx, Hx) {
        this.playVideoOrRewarded("rewarded", xx, Hx)
      }
      renderBanner(xx) {
        const Hx = this.getBaseDivId(xx.adId, xx.width, xx.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: xx.divId,
            baseDivId: Hx
          }])
        }))
      }
      getBaseDivId(xx, Hx, Ox) {
        return `pb-slot-bloxdio-${Hx}-${Ox}${xx>1?`-${xx}`:""}`
      }
      playVideoOrRewarded(xx, Hx, Ox) {
        var rx;
        let Kx = !1;
        const cx = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", Kx = !0
          },
          Jx = (xx, Hx) => {
            console.error(`AD: Error while playing Aditude video ad: ${xx}:`, Hx), cx(), Ox()
          };
        if (console.log(`AD: Requesting Aditude ${xx} ad`), void 0 === (null === (rx = window.tude) || void 0 === rx ? void 0 : rx.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${xx} ad playing`), void Jx("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: hx[xx],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((Ox => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Ox.on("playerClose", ((Ox, rx) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${xx} ad`), cx(), Hx()
              })).on("adPrefetchError", ((xx, Hx) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), Jx("Prefetch error", Hx)
              })).on("adError", ((xx, Hx) => {
                console.log("AD: Inside Aditude player.on adError"), Jx("Generic error", Hx)
              }));
              const rx = xx => {
                setTimeout((() => {
                  Kx || Ox.setVideoVolume(.5)
                }), xx)
              };
              rx(500), rx(1e3), rx(1500), rx(2e3)
            })).catch((xx => {
              Jx("Error occurred while requesting instream player", xx)
            }))
          } catch (Ox) {
            Jx("Failed to request instream player", Ox)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);