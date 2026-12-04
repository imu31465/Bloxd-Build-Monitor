export const id = 310;
export const ids = [310];
export const modules = {
  43275: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      playDocsSound: () => bF
    });
    var KF = IF(6568),
      sF = IF(39344),
      AF = IF(1400),
      uF = IF(39346);
    const iF = new Map;

    function bF(FF, cF, IF, bF, oF) {
      let rF, GF = 0;
      if (cF) rF = new KF.Howl({
        src: [`${AF.clientSideServerUrls.staticUrl}/sounds/music/${FF}.mp3`],
        html5: !0,
        volume: IF
      });
      else {
        const cF = (0, sF.t)(FF);
        GF = cF.ms / 1e3, rF = iF.get(FF), rF || (rF = new KF.Howl({
          src: [...cF.src],
          volume: 1
        }), iF.set(FF, rF))
      }
      const kF = cF ? rF.play() : rF.play(uF.d);
      rF.volume(IF, kF), bF > 0 && rF.seek(bF, kF);
      const QF = () => {
        const FF = rF.duration();
        return cF || FF > 0 ? FF : GF
      };
      let YF = !1;
      const zF = FF => {
          YF || (YF = !0, rF.off("play", BF, kF), rF.off("end", JF, kF), rF.off("loaderror", VF), rF.off("playerror", SF, kF), cF && rF.unload(), oF.onEnd(FF))
        },
        BF = () => {
          oF.onPlay(QF())
        },
        JF = () => {
          zF(!1)
        },
        SF = (cF, IF) => {
          console.error(`Could not play docs sound ${FF}`, IF), zF(!0)
        },
        VF = (IF, KF) => {
          cF || iF.get(FF) !== rF || (iF.delete(FF), rF.unload()), SF(IF, KF)
        };
      return rF.on("play", BF, kF), rF.once("end", JF, kF), rF.once("loaderror", VF), rF.once("playerror", SF, kF), {
        pause: () => {
          rF.pause(kF)
        },
        resume: () => {
          rF.play(kF)
        },
        seek: FF => {
          const cF = QF(),
            IF = Math.max(FF, 0);
          rF.seek(cF > 0 ? Math.min(IF, cF) : IF, kF)
        },
        VV: () => {
          const FF = rF.seek(kF);
          return "number" === typeof FF ? Math.max(0, FF) : 0
        },
        getDuration: QF,
        setVolume: FF => {
          rF.volume(FF, kF)
        },
        stop: () => {
          YF || (rF.stop(kF), zF(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);