export const id = 324;
export const ids = [324];
export const modules = {
  44330: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      playDocsSound: () => bs
    });
    var us = Gs(7143),
      ns = Gs(40179),
      cs = Gs(1396),
      Es = Gs(40181);
    const Ks = new Map;

    function bs(ss, ws, Gs, bs, os) {
      let Zs, Us = 0;
      if (ws) Zs = new us.Howl({
        src: [`${cs.clientSideServerUrls.staticUrl}/sounds/music/${ss}.mp3`],
        html5: !0,
        volume: Gs
      });
      else {
        const ws = (0, ns.r)(ss);
        Us = ws.ms / 1e3, Zs = Ks.get(ss), Zs || (Zs = new us.Howl({
          src: [...ws.src],
          volume: 1
        }), Ks.set(ss, Zs))
      }
      const Ps = ws ? Zs.play() : Zs.play(Es.e);
      Zs.volume(Gs, Ps), bs > 0 && Zs.seek(bs, Ps);
      const xs = () => {
        const ss = Zs.duration();
        return ws || ss > 0 ? ss : Us
      };
      let qs = !1;
      const ks = ss => {
          qs || (qs = !0, Zs.off("play", Qs, Ps), Zs.off("end", Ms, Ps), Zs.off("loaderror", Cs), Zs.off("playerror", ls, Ps), ws && Zs.unload(), os.onEnd(ss))
        },
        Qs = () => {
          os.onPlay(xs())
        },
        Ms = () => {
          ks(!1)
        },
        ls = (ws, Gs) => {
          console.error(`Could not play docs sound ${ss}`, Gs), ks(!0)
        },
        Cs = (Gs, us) => {
          ws || Ks.get(ss) !== Zs || (Ks.delete(ss), Zs.unload()), ls(Gs, us)
        };
      return Zs.on("play", Qs, Ps), Zs.once("end", Ms, Ps), Zs.once("loaderror", Cs), Zs.once("playerror", ls, Ps), {
        pause: () => {
          Zs.pause(Ps)
        },
        resume: () => {
          Zs.play(Ps)
        },
        seek: ss => {
          const ws = xs(),
            Gs = Math.max(ss, 0);
          Zs.seek(ws > 0 ? Math.min(Gs, ws) : Gs, Ps)
        },
        zC: () => {
          const ss = Zs.seek(Ps);
          return "number" === typeof ss ? Math.max(0, ss) : 0
        },
        getDuration: xs,
        setVolume: ss => {
          Zs.volume(ss, Ps)
        },
        stop: () => {
          qs || (Zs.stop(Ps), ks(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);