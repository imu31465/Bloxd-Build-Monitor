export const id = 311;
export const ids = [311];
export const modules = {
  43429: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      playDocsSound: () => MI
    });
    var WI = sI(6515),
      QI = sI(39444),
      TI = sI(1475),
      eI = sI(39450);
    const gI = new Map;

    function MI(II, RI, sI, MI, OI) {
      let lI, AI = 0;
      if (RI) lI = new WI.Howl({
        src: [`${TI.clientSideServerUrls.staticUrl}/sounds/music/${II}.mp3`],
        html5: !0,
        volume: sI
      });
      else {
        const RI = (0, QI.y)(II);
        AI = RI.ms / 1e3, lI = gI.get(II), lI || (lI = new WI.Howl({
          src: [...RI.src],
          volume: 1
        }), gI.set(II, lI))
      }
      const cI = RI ? lI.play() : lI.play(eI.c);
      lI.volume(sI, cI), MI > 0 && lI.seek(MI, cI);
      const zI = () => {
        const II = lI.duration();
        return RI || II > 0 ? II : AI
      };
      let JI = !1;
      const qI = II => {
          JI || (JI = !0, lI.off("play", XI, cI), lI.off("end", wI, cI), lI.off("loaderror", kI), lI.off("playerror", EI, cI), RI && lI.unload(), OI.onEnd(II))
        },
        XI = () => {
          OI.onPlay(zI())
        },
        wI = () => {
          qI(!1)
        },
        EI = (RI, sI) => {
          console.error(`Could not play docs sound ${II}`, sI), qI(!0)
        },
        kI = (sI, WI) => {
          RI || gI.get(II) !== lI || (gI.delete(II), lI.unload()), EI(sI, WI)
        };
      return lI.on("play", XI, cI), lI.once("end", wI, cI), lI.once("loaderror", kI), lI.once("playerror", EI, cI), {
        pause: () => {
          lI.pause(cI)
        },
        resume: () => {
          lI.play(cI)
        },
        seek: II => {
          const RI = zI(),
            sI = Math.max(II, 0);
          lI.seek(RI > 0 ? Math.min(sI, RI) : sI, cI)
        },
        Fk: () => {
          const II = lI.seek(cI);
          return "number" === typeof II ? Math.max(0, II) : 0
        },
        getDuration: zI,
        setVolume: II => {
          lI.volume(II, cI)
        },
        stop: () => {
          JI || (lI.stop(cI), qI(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);