export const id = 339;
export const ids = [339];
export const modules = {
  43071: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      playDocsSound: () => TU
    });
    var nU = eU(8051),
      FU = eU(13544),
      OU = eU(1538),
      pU = eU(13538);
    const KU = new Map;

    function TU(UU, jU, eU, TU, wU) {
      let qU, uU = 0;
      if (jU) qU = new nU.Howl({
        src: [`${OU.clientSideServerUrls.staticUrl}/sounds/music/${UU}.mp3`],
        html5: !0,
        volume: eU
      });
      else {
        const jU = (0, FU.r)(UU);
        uU = jU.ms / 1e3, qU = KU.get(UU), qU || (qU = new nU.Howl({
          src: [...jU.src],
          volume: 1
        }), KU.set(UU, qU))
      }
      const AU = jU ? qU.play() : qU.play(pU.b);
      (0, pU.c)(qU, eU, AU), TU > 0 && qU.seek(TU, AU);
      const lU = () => {
        const UU = qU.duration();
        return jU || UU > 0 ? UU : uU
      };
      let JU = !1;
      const WU = UU => {
          JU || (JU = !0, qU.off("play", aU, AU), qU.off("end", zU, AU), qU.off("loaderror", tU), qU.off("playerror", fU, AU), jU && qU.unload(), wU.onEnd(UU))
        },
        aU = () => {
          wU.onPlay(lU())
        },
        zU = () => {
          WU(!1)
        },
        fU = (jU, eU) => {
          console.error(`Could not play docs sound ${UU}`, eU), WU(!0)
        },
        tU = (eU, nU) => {
          jU || KU.get(UU) !== qU || (KU.delete(UU), qU.unload()), fU(eU, nU)
        };
      return qU.on("play", aU, AU), qU.once("end", zU, AU), qU.once("loaderror", tU), qU.once("playerror", fU, AU), {
        pause: () => {
          qU.pause(AU)
        },
        resume: () => {
          qU.play(AU)
        },
        seek: UU => {
          const jU = lU(),
            eU = Math.max(UU, 0);
          qU.seek(jU > 0 ? Math.min(eU, jU) : eU, AU)
        },
        jR: () => {
          const UU = qU.seek(AU);
          return "number" === typeof UU ? Math.max(0, UU) : 0
        },
        getDuration: lU,
        setVolume: UU => {
          (0, pU.c)(qU, UU, AU)
        },
        stop: () => {
          JU || (qU.stop(AU), WU(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);