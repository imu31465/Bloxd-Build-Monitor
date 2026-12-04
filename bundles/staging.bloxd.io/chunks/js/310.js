export const id = 310;
export const ids = [310];
export const modules = {
  43334: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      playDocsSound: () => vs
    });
    var Ps = qs(6575),
      as = qs(39251),
      Ys = qs(1480),
      bs = qs(39255);
    const gs = new Map;

    function vs(ss, Ms, qs, vs, Fs) {
      let zs, Xs = 0;
      if (Ms) zs = new Ps.Howl({
        src: [`${Ys.clientSideServerUrls.staticUrl}/sounds/music/${ss}.mp3`],
        html5: !0,
        volume: qs
      });
      else {
        const Ms = (0, as.r)(ss);
        Xs = Ms.ms / 1e3, zs = gs.get(ss), zs || (zs = new Ps.Howl({
          src: [...Ms.src],
          volume: 1
        }), gs.set(ss, zs))
      }
      const ds = Ms ? zs.play() : zs.play(bs.e);
      zs.volume(qs, ds), vs > 0 && zs.seek(vs, ds);
      const os = () => {
        const ss = zs.duration();
        return Ms || ss > 0 ? ss : Xs
      };
      let Bs = !1;
      const Os = ss => {
          Bs || (Bs = !0, zs.off("play", is, ds), zs.off("end", Ds, ds), zs.off("loaderror", Gs), zs.off("playerror", ts, ds), Ms && zs.unload(), Fs.onEnd(ss))
        },
        is = () => {
          Fs.onPlay(os())
        },
        Ds = () => {
          Os(!1)
        },
        ts = (Ms, qs) => {
          console.error(`Could not play docs sound ${ss}`, qs), Os(!0)
        },
        Gs = (qs, Ps) => {
          Ms || gs.get(ss) !== zs || (gs.delete(ss), zs.unload()), ts(qs, Ps)
        };
      return zs.on("play", is, ds), zs.once("end", Ds, ds), zs.once("loaderror", Gs), zs.once("playerror", ts, ds), {
        pause: () => {
          zs.pause(ds)
        },
        resume: () => {
          zs.play(ds)
        },
        seek: ss => {
          const Ms = os(),
            qs = Math.max(ss, 0);
          zs.seek(Ms > 0 ? Math.min(qs, Ms) : qs, ds)
        },
        wG: () => {
          const ss = zs.seek(ds);
          return "number" === typeof ss ? Math.max(0, ss) : 0
        },
        getDuration: os,
        setVolume: ss => {
          zs.volume(ss, ds)
        },
        stop: () => {
          Bs || (zs.stop(ds), Os(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);