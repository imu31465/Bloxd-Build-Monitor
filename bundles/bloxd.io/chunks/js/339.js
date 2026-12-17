export const id = 339;
export const ids = [339];
export const modules = {
  42715: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      playDocsSound: () => kO
    });
    var TO = MO(7799),
      SO = MO(13260),
      HO = MO(1501),
      IO = MO(13258);
    const uO = new Map;

    function kO(OO, DO, MO, kO, aO) {
      let QO, LO = 0;
      if (DO) QO = new TO.Howl({
        src: [`${HO.clientSideServerUrls.staticUrl}/sounds/music/${OO}.mp3`],
        html5: !0,
        volume: MO
      });
      else {
        const DO = (0, SO.x)(OO);
        LO = DO.ms / 1e3, QO = uO.get(OO), QO || (QO = new TO.Howl({
          src: [...DO.src],
          volume: 1
        }), uO.set(OO, QO))
      }
      const gO = DO ? QO.play() : QO.play(IO.e);
      (0, IO.h)(QO, MO, gO), kO > 0 && QO.seek(kO, gO);
      const zO = () => {
        const OO = QO.duration();
        return DO || OO > 0 ? OO : LO
      };
      let EO = !1;
      const PO = OO => {
          EO || (EO = !0, QO.off("play", xO, gO), QO.off("end", XO, gO), QO.off("loaderror", wO), QO.off("playerror", pO, gO), DO && QO.unload(), aO.onEnd(OO))
        },
        xO = () => {
          aO.onPlay(zO())
        },
        XO = () => {
          PO(!1)
        },
        pO = (DO, MO) => {
          console.error(`Could not play docs sound ${OO}`, MO), PO(!0)
        },
        wO = (MO, TO) => {
          DO || uO.get(OO) !== QO || (uO.delete(OO), QO.unload()), pO(MO, TO)
        };
      return QO.on("play", xO, gO), QO.once("end", XO, gO), QO.once("loaderror", wO), QO.once("playerror", pO, gO), {
        pause: () => {
          QO.pause(gO)
        },
        resume: () => {
          QO.play(gO)
        },
        seek: OO => {
          const DO = zO(),
            MO = Math.max(OO, 0);
          QO.seek(DO > 0 ? Math.min(MO, DO) : MO, gO)
        },
        gC: () => {
          const OO = QO.seek(gO);
          return "number" === typeof OO ? Math.max(0, OO) : 0
        },
        getDuration: zO,
        setVolume: OO => {
          (0, IO.h)(QO, OO, gO)
        },
        stop: () => {
          EO || (QO.stop(gO), PO(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);