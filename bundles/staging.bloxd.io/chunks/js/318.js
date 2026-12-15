export const id = 318;
export const ids = [318];
export const modules = {
  42003: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      playDocsSound: () => BO
    });
    var kO = EO(7338),
      LO = EO(12277),
      zO = EO(1363),
      nO = EO(12273);
    const dO = new Map;

    function BO(OO, yO, EO, BO, HO) {
      let QO, hO = 0;
      if (yO) QO = new kO.Howl({
        src: [`${zO.clientSideServerUrls.staticUrl}/sounds/music/${OO}.mp3`],
        html5: !0,
        volume: EO
      });
      else {
        const yO = (0, LO.x)(OO);
        hO = yO.ms / 1e3, QO = dO.get(OO), QO || (QO = new kO.Howl({
          src: [...yO.src],
          volume: 1
        }), dO.set(OO, QO))
      }
      const VO = yO ? QO.play() : QO.play(nO.e);
      (0, nO.g)(QO, EO, VO), BO > 0 && QO.seek(BO, VO);
      const tO = () => {
        const OO = QO.duration();
        return yO || OO > 0 ? OO : hO
      };
      let gO = !1;
      const wO = OO => {
          gO || (gO = !0, QO.off("play", bO, VO), QO.off("end", DO, VO), QO.off("loaderror", RO), QO.off("playerror", UO, VO), yO && QO.unload(), HO.onEnd(OO))
        },
        bO = () => {
          HO.onPlay(tO())
        },
        DO = () => {
          wO(!1)
        },
        UO = (yO, EO) => {
          console.error(`Could not play docs sound ${OO}`, EO), wO(!0)
        },
        RO = (EO, kO) => {
          yO || dO.get(OO) !== QO || (dO.delete(OO), QO.unload()), UO(EO, kO)
        };
      return QO.on("play", bO, VO), QO.once("end", DO, VO), QO.once("loaderror", RO), QO.once("playerror", UO, VO), {
        pause: () => {
          QO.pause(VO)
        },
        resume: () => {
          QO.play(VO)
        },
        seek: OO => {
          const yO = tO(),
            EO = Math.max(OO, 0);
          QO.seek(yO > 0 ? Math.min(EO, yO) : EO, VO)
        },
        oR: () => {
          const OO = QO.seek(VO);
          return "number" === typeof OO ? Math.max(0, OO) : 0
        },
        getDuration: tO,
        setVolume: OO => {
          (0, nO.g)(QO, OO, VO)
        },
        stop: () => {
          gO || (QO.stop(VO), wO(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);