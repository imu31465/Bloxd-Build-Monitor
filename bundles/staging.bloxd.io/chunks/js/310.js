export const id = 310;
export const ids = [310];
export const modules = {
  43391: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      playDocsSound: () => zs
    });
    var ks = ts(6727),
      os = ts(39381),
      Es = ts(1438),
      Ps = ts(39390);
    const Os = new Map;

    function zs(ss, Cs, ts, zs, hs) {
      let ps, xs = 0;
      if (Cs) ps = new ks.Howl({
        src: [`${Es.clientSideServerUrls.staticUrl}/sounds/music/${ss}.mp3`],
        html5: !0,
        volume: ts
      });
      else {
        const Cs = (0, os.q)(ss);
        xs = Cs.ms / 1e3, ps = Os.get(ss), ps || (ps = new ks.Howl({
          src: [...Cs.src],
          volume: 1
        }), Os.set(ss, ps))
      }
      const Ds = Cs ? ps.play() : ps.play(Ps.b);
      ps.volume(ts, Ds), zs > 0 && ps.seek(zs, Ds);
      const qs = () => {
        const ss = ps.duration();
        return Cs || ss > 0 ? ss : xs
      };
      let fs = !1;
      const Hs = ss => {
          fs || (fs = !0, ps.off("play", Ts, Ds), ps.off("end", Ms, Ds), ps.off("loaderror", Xs), ps.off("playerror", ws, Ds), Cs && ps.unload(), hs.onEnd(ss))
        },
        Ts = () => {
          hs.onPlay(qs())
        },
        Ms = () => {
          Hs(!1)
        },
        ws = (Cs, ts) => {
          console.error(`Could not play docs sound ${ss}`, ts), Hs(!0)
        },
        Xs = (ts, ks) => {
          Cs || Os.get(ss) !== ps || (Os.delete(ss), ps.unload()), ws(ts, ks)
        };
      return ps.on("play", Ts, Ds), ps.once("end", Ms, Ds), ps.once("loaderror", Xs), ps.once("playerror", ws, Ds), {
        pause: () => {
          ps.pause(Ds)
        },
        resume: () => {
          ps.play(Ds)
        },
        seek: ss => {
          const Cs = qs(),
            ts = Math.max(ss, 0);
          ps.seek(Cs > 0 ? Math.min(ts, Cs) : ts, Ds)
        },
        cV: () => {
          const ss = ps.seek(Ds);
          return "number" === typeof ss ? Math.max(0, ss) : 0
        },
        getDuration: qs,
        setVolume: ss => {
          ps.volume(ss, Ds)
        },
        stop: () => {
          fs || (ps.stop(Ds), Hs(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);