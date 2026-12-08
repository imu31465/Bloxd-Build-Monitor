export const id = 320;
export const ids = [320];
export const modules = {
  44360: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      playDocsSound: () => lP
    });
    var AP = RP(6921),
      fP = RP(40004),
      sP = RP(1453),
      SP = RP(40009);
    const GP = new Map;

    function lP(PP, JP, RP, lP, wP) {
      let IP, gP = 0;
      if (JP) IP = new AP.Howl({
        src: [`${sP.clientSideServerUrls.staticUrl}/sounds/music/${PP}.mp3`],
        html5: !0,
        volume: RP
      });
      else {
        const JP = (0, fP.w)(PP);
        gP = JP.ms / 1e3, IP = GP.get(PP), IP || (IP = new AP.Howl({
          src: [...JP.src],
          volume: 1
        }), GP.set(PP, IP))
      }
      const jP = JP ? IP.play() : IP.play(SP.c);
      IP.volume(RP, jP), lP > 0 && IP.seek(lP, jP);
      const vP = () => {
        const PP = IP.duration();
        return JP || PP > 0 ? PP : gP
      };
      let yP = !1;
      const zP = PP => {
          yP || (yP = !0, IP.off("play", pP, jP), IP.off("end", xP, jP), IP.off("loaderror", HP), IP.off("playerror", LP, jP), JP && IP.unload(), wP.onEnd(PP))
        },
        pP = () => {
          wP.onPlay(vP())
        },
        xP = () => {
          zP(!1)
        },
        LP = (JP, RP) => {
          console.error(`Could not play docs sound ${PP}`, RP), zP(!0)
        },
        HP = (RP, AP) => {
          JP || GP.get(PP) !== IP || (GP.delete(PP), IP.unload()), LP(RP, AP)
        };
      return IP.on("play", pP, jP), IP.once("end", xP, jP), IP.once("loaderror", HP), IP.once("playerror", LP, jP), {
        pause: () => {
          IP.pause(jP)
        },
        resume: () => {
          IP.play(jP)
        },
        seek: PP => {
          const JP = vP(),
            RP = Math.max(PP, 0);
          IP.seek(JP > 0 ? Math.min(RP, JP) : RP, jP)
        },
        YH: () => {
          const PP = IP.seek(jP);
          return "number" === typeof PP ? Math.max(0, PP) : 0
        },
        getDuration: vP,
        setVolume: PP => {
          IP.volume(PP, jP)
        },
        stop: () => {
          yP || (IP.stop(jP), zP(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);