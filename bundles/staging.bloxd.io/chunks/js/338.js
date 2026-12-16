export const id = 338;
export const ids = [338];
export const modules = {
  43144: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      playDocsSound: () => wI
    });
    var pI = iI(7927),
      rI = iI(12961),
      mI = iI(1574),
      EI = iI(12952);
    const gI = new Map;

    function wI(II, JI, iI, wI, MI) {
      let uI, xI = 0;
      if (JI) uI = new pI.Howl({
        src: [`${mI.clientSideServerUrls.staticUrl}/sounds/music/${II}.mp3`],
        html5: !0,
        volume: iI
      });
      else {
        const JI = (0, rI.w)(II);
        xI = JI.ms / 1e3, uI = gI.get(II), uI || (uI = new pI.Howl({
          src: [...JI.src],
          volume: 1
        }), gI.set(II, uI))
      }
      const kI = JI ? uI.play() : uI.play(EI.c);
      (0, EI.g)(uI, iI, kI), wI > 0 && uI.seek(wI, kI);
      const eI = () => {
        const II = uI.duration();
        return JI || II > 0 ? II : xI
      };
      let PI = !1;
      const DI = II => {
          PI || (PI = !0, uI.off("play", LI, kI), uI.off("end", XI, kI), uI.off("loaderror", qI), uI.off("playerror", HI, kI), JI && uI.unload(), MI.onEnd(II))
        },
        LI = () => {
          MI.onPlay(eI())
        },
        XI = () => {
          DI(!1)
        },
        HI = (JI, iI) => {
          console.error(`Could not play docs sound ${II}`, iI), DI(!0)
        },
        qI = (iI, pI) => {
          JI || gI.get(II) !== uI || (gI.delete(II), uI.unload()), HI(iI, pI)
        };
      return uI.on("play", LI, kI), uI.once("end", XI, kI), uI.once("loaderror", qI), uI.once("playerror", HI, kI), {
        pause: () => {
          uI.pause(kI)
        },
        resume: () => {
          uI.play(kI)
        },
        seek: II => {
          const JI = eI(),
            iI = Math.max(II, 0);
          uI.seek(JI > 0 ? Math.min(iI, JI) : iI, kI)
        },
        wZ: () => {
          const II = uI.seek(kI);
          return "number" === typeof II ? Math.max(0, II) : 0
        },
        getDuration: eI,
        setVolume: II => {
          (0, EI.g)(uI, II, kI)
        },
        stop: () => {
          PI || (uI.stop(kI), DI(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);