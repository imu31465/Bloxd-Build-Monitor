export const id = 311;
export const ids = [311];
export const modules = {
  43531: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      playDocsSound: () => rs
    });
    var fs = xs(6668),
      Bs = xs(39488),
      Gs = xs(1429),
      Ys = xs(39493);
    const Xs = new Map;

    function rs(ss, ds, xs, rs, Es) {
      let qs, Ns = 0;
      if (ds) qs = new fs.Howl({
        src: [`${Gs.clientSideServerUrls.staticUrl}/sounds/music/${ss}.mp3`],
        html5: !0,
        volume: xs
      });
      else {
        const ds = (0, Bs.w)(ss);
        Ns = ds.ms / 1e3, qs = Xs.get(ss), qs || (qs = new fs.Howl({
          src: [...ds.src],
          volume: 1
        }), Xs.set(ss, qs))
      }
      const Ks = ds ? qs.play() : qs.play(Ys.d);
      qs.volume(xs, Ks), rs > 0 && qs.seek(rs, Ks);
      const ws = () => {
        const ss = qs.duration();
        return ds || ss > 0 ? ss : Ns
      };
      let Ls = !1;
      const Vs = ss => {
          Ls || (Ls = !0, qs.off("play", Fs, Ks), qs.off("end", is, Ks), qs.off("loaderror", ps), qs.off("playerror", Os, Ks), ds && qs.unload(), Es.onEnd(ss))
        },
        Fs = () => {
          Es.onPlay(ws())
        },
        is = () => {
          Vs(!1)
        },
        Os = (ds, xs) => {
          console.error(`Could not play docs sound ${ss}`, xs), Vs(!0)
        },
        ps = (xs, fs) => {
          ds || Xs.get(ss) !== qs || (Xs.delete(ss), qs.unload()), Os(xs, fs)
        };
      return qs.on("play", Fs, Ks), qs.once("end", is, Ks), qs.once("loaderror", ps), qs.once("playerror", Os, Ks), {
        pause: () => {
          qs.pause(Ks)
        },
        resume: () => {
          qs.play(Ks)
        },
        seek: ss => {
          const ds = ws(),
            xs = Math.max(ss, 0);
          qs.seek(ds > 0 ? Math.min(xs, ds) : xs, Ks)
        },
        JR: () => {
          const ss = qs.seek(Ks);
          return "number" === typeof ss ? Math.max(0, ss) : 0
        },
        getDuration: ws,
        setVolume: ss => {
          qs.volume(ss, Ks)
        },
        stop: () => {
          Ls || (qs.stop(Ks), Vs(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);