export const id = 291;
export const ids = [291];
export const modules = {
  42203: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      playDocsSound: () => Fs
    });
    var Ts = fs(5988),
      ws = fs(38435),
      Ds = fs(1272),
      Ks = fs(38442);
    const ls = new Map;

    function Fs(ss, Qs, fs, Fs, vs) {
      let Us, Hs = 0;
      if (Qs) Us = new Ts.Howl({
        src: [`${Ds.clientSideServerUrls.staticUrl}/sounds/music/${ss}.mp3`],
        html5: !0,
        volume: fs
      });
      else {
        const Qs = (0, ws.x)(ss);
        Hs = Qs.ms / 1e3, Us = ls.get(ss), Us || (Us = new Ts.Howl({
          src: [...Qs.src],
          volume: 1
        }), ls.set(ss, Us))
      }
      const as = Qs ? Us.play() : Us.play(Ks.c);
      Us.volume(fs, as), Fs > 0 && Us.seek(Fs, as);
      const Bs = () => {
        const ss = Us.duration();
        return Qs || ss > 0 ? ss : Hs
      };
      let Os = !1;
      const As = ss => {
          Os || (Os = !0, Us.off("play", Ms, as), Us.off("end", ys, as), Us.off("loaderror", ns), Us.off("playerror", es, as), Qs && Us.unload(), vs.onEnd(ss))
        },
        Ms = () => {
          vs.onPlay(Bs())
        },
        ys = () => {
          As(!1)
        },
        es = (Qs, fs) => {
          console.error(`Could not play docs sound ${ss}`, fs), As(!0)
        },
        ns = (fs, Ts) => {
          Qs || ls.get(ss) !== Us || (ls.delete(ss), Us.unload()), es(fs, Ts)
        };
      return Us.on("play", Ms, as), Us.once("end", ys, as), Us.once("loaderror", ns), Us.once("playerror", es, as), {
        pause: () => {
          Us.pause(as)
        },
        resume: () => {
          Us.play(as)
        },
        seek: ss => {
          const Qs = Bs(),
            fs = Math.max(ss, 0);
          Us.seek(Qs > 0 ? Math.min(fs, Qs) : fs, as)
        },
        oN: () => {
          const ss = Us.seek(as);
          return "number" === typeof ss ? Math.max(0, ss) : 0
        },
        getDuration: Bs,
        setVolume: ss => {
          Us.volume(ss, as)
        },
        stop: () => {
          Os || (Us.stop(as), As(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);