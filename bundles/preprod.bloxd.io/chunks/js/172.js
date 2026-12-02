export const id = 172;
export const ids = [172];
export const modules = {
  8242: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      AditudeSdkAdaptor: () => IV
    });
    var tV = PV(1553),
      pV = PV(1319);
    const fV = {
      video: "pb-slot-interstitial-video",
      rewarded: "pb-slot-rewarded-video"
    };
    class IV extends tV.e {
      constructor() {
        super(), this.name = "aditude"
      }
      static async setup() {
        return window.tude = window.tude || {
          cmd: []
        }, await (0, pV.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new IV
      }
      playVideoAd(VV, XV) {
        this.playVideoOrRewarded("video", VV, VV)
      }
      playRewarded(VV, XV) {
        this.playVideoOrRewarded("rewarded", VV, XV)
      }
      renderBanner(VV) {
        const XV = this.getBaseDivId(VV.adId, VV.width, VV.height);
        window.tude.cmd.push((function() {
          window.tude.refreshAdsViaDivMappings([{
            divId: VV.divId,
            baseDivId: XV
          }])
        }))
      }
      getBaseDivId(VV, XV, PV) {
        return `pb-slot-bloxdio-${XV}-${PV}${VV>1?`-${VV}`:""}`
      }
      playVideoOrRewarded(VV, XV, PV) {
        var tV;
        let pV = !1;
        const IV = () => {
            document.getElementById("GenericVideoWrapper").style.display = "none", pV = !0
          },
          SV = (VV, XV) => {
            console.error(`AD: Error while playing Aditude video ad: ${VV}:`, XV), IV(), PV()
          };
        if (console.log(`AD: Requesting Aditude ${VV} ad`), void 0 === (null === (tV = window.tude) || void 0 === tV ? void 0 : tV.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${VV} ad playing`), void SV("Aditude ad lib not loaded", null);
        document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
          console.log("AD: Inside Aditude window.tude.cmd.push");
          try {
            window.tude.requestInstreamPlayer({
              code: fV[VV],
              divId: "GenericVideoInner",
              mode: "adOnly"
            }).then((PV => {
              console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), PV.on("playerClose", ((PV, tV) => {
                console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${VV} ad`), IV(), XV()
              })).on("adPrefetchError", ((VV, XV) => {
                console.log("AD: Inside Aditude player.on adPrefetchError"), SV("Prefetch error", XV)
              })).on("adError", ((VV, XV) => {
                console.log("AD: Inside Aditude player.on adError"), SV("Generic error", XV)
              }));
              const tV = VV => {
                setTimeout((() => {
                  pV || PV.setVideoVolume(.5)
                }), VV)
              };
              tV(500), tV(1e3), tV(1500), tV(2e3)
            })).catch((VV => {
              SV("Error occurred while requesting instream player", VV)
            }))
          } catch (PV) {
            SV("Failed to request instream player", PV)
          }
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);