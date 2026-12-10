export const id = 324;
export const ids = [324];
export const modules = {
  44592: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      playDocsSound: () => HN
    });
    var tN = eN(7287),
      ON = eN(40324),
      VN = eN(1448),
      uN = eN(40327);
    const KN = new Map;

    function HN(NN, nN, eN, HN, FN) {
      let fN, rN = 0;
      if (nN) fN = new tN.Howl({
        src: [`${VN.clientSideServerUrls.staticUrl}/sounds/music/${NN}.mp3`],
        html5: !0,
        volume: eN
      });
      else {
        const nN = (0, ON.q)(NN);
        rN = nN.ms / 1e3, fN = KN.get(NN), fN || (fN = new tN.Howl({
          src: [...nN.src],
          volume: 1
        }), KN.set(NN, fN))
      }
      const dN = nN ? fN.play() : fN.play(uN.b);
      fN.volume(eN, dN), HN > 0 && fN.seek(HN, dN);
      const LN = () => {
        const NN = fN.duration();
        return nN || NN > 0 ? NN : rN
      };
      let BN = !1;
      const jN = NN => {
          BN || (BN = !0, fN.off("play", TN, dN), fN.off("end", hN, dN), fN.off("loaderror", XN), fN.off("playerror", RN, dN), nN && fN.unload(), FN.onEnd(NN))
        },
        TN = () => {
          FN.onPlay(LN())
        },
        hN = () => {
          jN(!1)
        },
        RN = (nN, eN) => {
          console.error(`Could not play docs sound ${NN}`, eN), jN(!0)
        },
        XN = (eN, tN) => {
          nN || KN.get(NN) !== fN || (KN.delete(NN), fN.unload()), RN(eN, tN)
        };
      return fN.on("play", TN, dN), fN.once("end", hN, dN), fN.once("loaderror", XN), fN.once("playerror", RN, dN), {
        pause: () => {
          fN.pause(dN)
        },
        resume: () => {
          fN.play(dN)
        },
        seek: NN => {
          const nN = LN(),
            eN = Math.max(NN, 0);
          fN.seek(nN > 0 ? Math.min(eN, nN) : eN, dN)
        },
        EY: () => {
          const NN = fN.seek(dN);
          return "number" === typeof NN ? Math.max(0, NN) : 0
        },
        getDuration: LN,
        setVolume: NN => {
          fN.volume(NN, dN)
        },
        stop: () => {
          BN || (fN.stop(dN), jN(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);