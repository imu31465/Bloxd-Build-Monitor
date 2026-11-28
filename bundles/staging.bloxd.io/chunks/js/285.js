export const id = 285;
export const ids = [285];
export const modules = {
  41774: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      playDocsSound: () => xJ
    });
    var eJ = cJ(5730),
      sJ = cJ(37888),
      nJ = cJ(1215),
      WJ = cJ(37894);
    const PJ = new Map;

    function xJ(JJ, ZJ, cJ, xJ, FJ) {
      let iJ, hJ = 0;
      if (ZJ) iJ = new eJ.Howl({
        src: [`${nJ.clientSideServerUrls.staticUrl}/sounds/music/${JJ}.mp3`],
        html5: !0,
        volume: cJ
      });
      else {
        const ZJ = (0, sJ.q)(JJ);
        hJ = ZJ.ms / 1e3, iJ = PJ.get(JJ), iJ || (iJ = new eJ.Howl({
          src: [...ZJ.src],
          volume: 1
        }), PJ.set(JJ, iJ))
      }
      const SJ = ZJ ? iJ.play() : iJ.play(WJ.b);
      iJ.volume(cJ, SJ), xJ > 0 && iJ.seek(xJ, SJ);
      const RJ = () => {
        const JJ = iJ.duration();
        return ZJ || JJ > 0 ? JJ : hJ
      };
      let CJ = !1;
      const tJ = JJ => {
          CJ || (CJ = !0, iJ.off("play", gJ, SJ), iJ.off("end", pJ, SJ), iJ.off("loaderror", jJ), iJ.off("playerror", qJ, SJ), ZJ && iJ.unload(), FJ.onEnd(JJ))
        },
        gJ = () => {
          FJ.onPlay(RJ())
        },
        pJ = () => {
          tJ(!1)
        },
        qJ = (ZJ, cJ) => {
          console.error(`Could not play docs sound ${JJ}`, cJ), tJ(!0)
        },
        jJ = (cJ, eJ) => {
          ZJ || PJ.get(JJ) !== iJ || (PJ.delete(JJ), iJ.unload()), qJ(cJ, eJ)
        };
      return iJ.on("play", gJ, SJ), iJ.once("end", pJ, SJ), iJ.once("loaderror", jJ), iJ.once("playerror", qJ, SJ), {
        pause: () => {
          iJ.pause(SJ)
        },
        resume: () => {
          iJ.play(SJ)
        },
        seek: JJ => {
          const ZJ = RJ(),
            cJ = Math.max(JJ, 0);
          iJ.seek(ZJ > 0 ? Math.min(cJ, ZJ) : cJ, SJ)
        },
        vI: () => {
          const JJ = iJ.seek(SJ);
          return "number" === typeof JJ ? Math.max(0, JJ) : 0
        },
        getDuration: RJ,
        setVolume: JJ => {
          iJ.volume(JJ, SJ)
        },
        stop: () => {
          CJ || (iJ.stop(SJ), tJ(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);