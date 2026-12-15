export const id = 332;
export const ids = [332];
export const modules = {
  42781: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      playDocsSound: () => uD
    });
    var kD = FD(7616),
      sD = FD(12619),
      UD = FD(1455),
      xD = FD(12612);
    const dD = new Map;

    function uD(DD, JD, FD, uD, pD) {
      let zD, jD = 0;
      if (JD) zD = new kD.Howl({
        src: [`${UD.clientSideServerUrls.staticUrl}/sounds/music/${DD}.mp3`],
        html5: !0,
        volume: FD
      });
      else {
        const JD = (0, sD.z)(DD);
        jD = JD.ms / 1e3, zD = dD.get(DD), zD || (zD = new kD.Howl({
          src: [...JD.src],
          volume: 1
        }), dD.set(DD, zD))
      }
      const tD = JD ? zD.play() : zD.play(xD.c);
      (0, xD.e)(zD, FD, tD), uD > 0 && zD.seek(uD, tD);
      const eD = () => {
        const DD = zD.duration();
        return JD || DD > 0 ? DD : jD
      };
      let yD = !1;
      const hD = DD => {
          yD || (yD = !0, zD.off("play", rD, tD), zD.off("end", GD, tD), zD.off("loaderror", LD), zD.off("playerror", BD, tD), JD && zD.unload(), pD.onEnd(DD))
        },
        rD = () => {
          pD.onPlay(eD())
        },
        GD = () => {
          hD(!1)
        },
        BD = (JD, FD) => {
          console.error(`Could not play docs sound ${DD}`, FD), hD(!0)
        },
        LD = (FD, kD) => {
          JD || dD.get(DD) !== zD || (dD.delete(DD), zD.unload()), BD(FD, kD)
        };
      return zD.on("play", rD, tD), zD.once("end", GD, tD), zD.once("loaderror", LD), zD.once("playerror", BD, tD), {
        pause: () => {
          zD.pause(tD)
        },
        resume: () => {
          zD.play(tD)
        },
        seek: DD => {
          const JD = eD(),
            FD = Math.max(DD, 0);
          zD.seek(JD > 0 ? Math.min(FD, JD) : FD, tD)
        },
        PB: () => {
          const DD = zD.seek(tD);
          return "number" === typeof DD ? Math.max(0, DD) : 0
        },
        getDuration: eD,
        setVolume: DD => {
          (0, xD.e)(zD, DD, tD)
        },
        stop: () => {
          yD || (zD.stop(tD), hD(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);