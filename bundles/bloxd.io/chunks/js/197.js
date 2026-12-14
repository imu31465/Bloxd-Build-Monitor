export const id = 197;
export const ids = [197];
export const modules = {
  9612: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      AditudeSdkAdaptor: () => qY
    });
    var lY = bY(1763),
      HY = bY(1497);
    const vY = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class qY extends lY.b {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, HY.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new qY
      }
      playVideoAd(YY, QY) {
        this.playVideoOrRewarded("video", YY, YY)
      }
      playRewarded(YY, QY) {
        this.playVideoOrRewarded("rewarded", YY, QY)
      }
      renderBanner(YY) {
        const QY = this.getBaseDivId(YY.adId, YY.width, YY.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: YY.divId,
            baseDivId: QY
          }])
        }))
      }
      getBaseDivId(YY, QY, bY) {
        return `pb-slot-bloxdio-${QY}-${bY}${YY>1?`-${YY}`:""}`
      }
      playVideoOrRewarded(YY, QY, bY) {
        var lY;
        let HY = !1;
        const qY = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", HY = !0
          },
          BY = (YY, QY) => {
            console.error(`AD: Error while playing Aditude video ad: ${YY}:`, QY), qY(), bY()
          };
        if (console.log(`AD: Requesting Aditude ${YY} ad`), void 0 === (null === (lY = window.tude) || void 0 === lY ? void 0 : lY.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${YY} ad playing`), void BY("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: vY[YY],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((bY => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), bY.on("playerClose", ((bY, lY) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${YY} ad`), qY(), QY()
              })).on("adPrefetchError", ((YY, QY) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), BY("Prefetch error", QY)
              })).on("adError", ((YY, QY) => {
                console.log("AD: Inside Aditude player.on adError"), BY("Generic error", QY)
              }));
              const lY = YY => {
                setTimeout((() => {
                  HY || bY.setVideoVolume(.5)
                }), YY)
              };
              lY(500), lY(1e3), lY(1500), lY(2e3)
            })).catch((YY => {
              BY("Error occurred while requesting instream player", YY)
            }))
          } catch (bY) {
            BY("Failed to request instream player", bY)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);