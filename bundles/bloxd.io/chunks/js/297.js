export const id = 297;
export const ids = [297];
export const modules = {
  41112: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      playDocsSound: () => af
    });
    var bf = If(7033),
      ef = If(40113),
      Lf = If(1387),
      nf = If(40118);
    const Ef = new Map;

    function af(ff, tf, If, af, df) {
      let sf, Df = 0;
      if (tf) sf = new bf.Howl({
        src: [`${Lf.clientSideServerUrls.staticUrl}/sounds/music/${ff}.mp3`],
        html5: !0,
        volume: If
      });
      else {
        const tf = (0, ef.z)(ff);
        Df = tf.ms / 1e3, sf = Ef.get(ff), sf || (sf = new bf.Howl({
          src: [...tf.src],
          volume: 1
        }), Ef.set(ff, sf))
      }
      const zf = tf ? sf.play() : sf.play(nf.d);
      sf.volume(If, zf), af > 0 && sf.seek(af, zf);
      const uf = () => {
        const ff = sf.duration();
        return tf || ff > 0 ? ff : Df
      };
      let Xf = !1;
      const of = ff => {
        Xf || (Xf = !0, sf.off("play", Cf, zf), sf.off("end", wf, zf), sf.off("loaderror", Jf), sf.off("playerror", Uf, zf), tf && sf.unload(), df.onEnd(ff))
      }, Cf = () => {
        df.onPlay(uf())
      }, wf = () => {
        of(!1)
      }, Uf = (tf, If) => {
        console.error(`Could not play docs sound ${ff}`, If), of(!0)
      }, Jf = (If, bf) => {
        tf || Ef.get(ff) !== sf || (Ef.delete(ff), sf.unload()), Uf(If, bf)
      };
      return sf.on("play", Cf, zf), sf.once("end", wf, zf), sf.once("loaderror", Jf), sf.once("playerror", Uf, zf), {
        pause: () => {
          sf.pause(zf)
        },
        resume: () => {
          sf.play(zf)
        },
        seek: ff => {
          const tf = uf(),
            If = Math.max(ff, 0);
          sf.seek(tf > 0 ? Math.min(If, tf) : If, zf)
        },
        PU: () => {
          const ff = sf.seek(zf);
          return "number" === typeof ff ? Math.max(0, ff) : 0
        },
        getDuration: uf,
        setVolume: ff => {
          sf.volume(ff, zf)
        },
        stop: () => {
          Xf || (sf.stop(zf), of(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);