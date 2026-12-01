export const id = 297;
export const ids = [297];
export const modules = {
  42604: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      playDocsSound: () => KF
    });
    var HF = pF(6131),
      oF = pF(38723),
      vF = pF(1324),
      WF = pF(38729);
    const tF = new Map;

    function KF(FF, jF, pF, KF, zF) {
      let CF, qF = 0;
      if (jF) CF = new HF.Howl({
        src: [`${vF.clientSideServerUrls.staticUrl}/sounds/music/${FF}.mp3`],
        html5: !0,
        volume: pF
      });
      else {
        const jF = (0, oF.q)(FF);
        qF = jF.ms / 1e3, CF = tF.get(FF), CF || (CF = new HF.Howl({
          src: [...jF.src],
          volume: 1
        }), tF.set(FF, CF))
      }
      const gF = jF ? CF.play() : CF.play(WF.e);
      CF.volume(pF, gF), KF > 0 && CF.seek(KF, gF);
      const iF = () => {
        const FF = CF.duration();
        return jF || FF > 0 ? FF : qF
      };
      let lF = !1;
      const sF = FF => {
          lF || (lF = !0, CF.off("play", ZF, gF), CF.off("end", yF, gF), CF.off("loaderror", RF), CF.off("playerror", JF, gF), jF && CF.unload(), zF.onEnd(FF))
        },
        ZF = () => {
          zF.onPlay(iF())
        },
        yF = () => {
          sF(!1)
        },
        JF = (jF, pF) => {
          console.error(`Could not play docs sound ${FF}`, pF), sF(!0)
        },
        RF = (pF, HF) => {
          jF || tF.get(FF) !== CF || (tF.delete(FF), CF.unload()), JF(pF, HF)
        };
      return CF.on("play", ZF, gF), CF.once("end", yF, gF), CF.once("loaderror", RF), CF.once("playerror", JF, gF), {
        pause: () => {
          CF.pause(gF)
        },
        resume: () => {
          CF.play(gF)
        },
        seek: FF => {
          const jF = iF(),
            pF = Math.max(FF, 0);
          CF.seek(jF > 0 ? Math.min(pF, jF) : pF, gF)
        },
        LJ: () => {
          const FF = CF.seek(gF);
          return "number" === typeof FF ? Math.max(0, FF) : 0
        },
        getDuration: iF,
        setVolume: FF => {
          CF.volume(FF, gF)
        },
        stop: () => {
          lF || (CF.stop(gF), sF(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);