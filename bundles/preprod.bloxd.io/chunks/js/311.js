export const id = 311;
export const ids = [311];
export const modules = {
  43592: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      playDocsSound: () => NU
    });
    var tU = FU(6491),
      aU = FU(39651),
      gU = FU(1437),
      pU = FU(39653);
    const nU = new Map;

    function NU(UU, uU, FU, NU, dU) {
      let AU, oU = 0;
      if (uU) AU = new tU.Howl({
        src: [`${gU.clientSideServerUrls.staticUrl}/sounds/music/${UU}.mp3`],
        html5: !0,
        volume: FU
      });
      else {
        const uU = (0, aU.t)(UU);
        oU = uU.ms / 1e3, AU = nU.get(UU), AU || (AU = new tU.Howl({
          src: [...uU.src],
          volume: 1
        }), nU.set(UU, AU))
      }
      const WU = uU ? AU.play() : AU.play(pU.b);
      AU.volume(FU, WU), NU > 0 && AU.seek(NU, WU);
      const KU = () => {
        const UU = AU.duration();
        return uU || UU > 0 ? UU : oU
      };
      let xU = !1;
      const LU = UU => {
          xU || (xU = !0, AU.off("play", eU, WU), AU.off("end", bU, WU), AU.off("loaderror", CU), AU.off("playerror", qU, WU), uU && AU.unload(), dU.onEnd(UU))
        },
        eU = () => {
          dU.onPlay(KU())
        },
        bU = () => {
          LU(!1)
        },
        qU = (uU, FU) => {
          console.error(`Could not play docs sound ${UU}`, FU), LU(!0)
        },
        CU = (FU, tU) => {
          uU || nU.get(UU) !== AU || (nU.delete(UU), AU.unload()), qU(FU, tU)
        };
      return AU.on("play", eU, WU), AU.once("end", bU, WU), AU.once("loaderror", CU), AU.once("playerror", qU, WU), {
        pause: () => {
          AU.pause(WU)
        },
        resume: () => {
          AU.play(WU)
        },
        seek: UU => {
          const uU = KU(),
            FU = Math.max(UU, 0);
          AU.seek(uU > 0 ? Math.min(FU, uU) : FU, WU)
        },
        mC: () => {
          const UU = AU.seek(WU);
          return "number" === typeof UU ? Math.max(0, UU) : 0
        },
        getDuration: KU,
        setVolume: UU => {
          AU.volume(UU, WU)
        },
        stop: () => {
          xU || (AU.stop(WU), LU(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);