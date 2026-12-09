export const id = 324;
export const ids = [324];
export const modules = {
  44650: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      playDocsSound: () => Gt
    });
    var Lt = ht(7199),
      Rt = ht(40308),
      At = ht(1429),
      bt = ht(40312);
    const Ut = new Map;

    function Gt(tt, pt, ht, Gt, et) {
      let kt, mt = 0;
      if (pt) kt = new Lt.Howl({
        src: [`${At.clientSideServerUrls.staticUrl}/sounds/music/${tt}.mp3`],
        html5: !0,
        volume: ht
      });
      else {
        const pt = (0, Rt.s)(tt);
        mt = pt.ms / 1e3, kt = Ut.get(tt), kt || (kt = new Lt.Howl({
          src: [...pt.src],
          volume: 1
        }), Ut.set(tt, kt))
      }
      const Tt = pt ? kt.play() : kt.play(bt.e);
      kt.volume(ht, Tt), Gt > 0 && kt.seek(Gt, Tt);
      const Ot = () => {
        const tt = kt.duration();
        return pt || tt > 0 ? tt : mt
      };
      let rt = !1;
      const ft = tt => {
          rt || (rt = !0, kt.off("play", Kt, Tt), kt.off("end", it, Tt), kt.off("loaderror", ot), kt.off("playerror", qt, Tt), pt && kt.unload(), et.onEnd(tt))
        },
        Kt = () => {
          et.onPlay(Ot())
        },
        it = () => {
          ft(!1)
        },
        qt = (pt, ht) => {
          console.error(`Could not play docs sound ${tt}`, ht), ft(!0)
        },
        ot = (ht, Lt) => {
          pt || Ut.get(tt) !== kt || (Ut.delete(tt), kt.unload()), qt(ht, Lt)
        };
      return kt.on("play", Kt, Tt), kt.once("end", it, Tt), kt.once("loaderror", ot), kt.once("playerror", qt, Tt), {
        pause: () => {
          kt.pause(Tt)
        },
        resume: () => {
          kt.play(Tt)
        },
        seek: tt => {
          const pt = Ot(),
            ht = Math.max(tt, 0);
          kt.seek(pt > 0 ? Math.min(ht, pt) : ht, Tt)
        },
        EY: () => {
          const tt = kt.seek(Tt);
          return "number" === typeof tt ? Math.max(0, tt) : 0
        },
        getDuration: Ot,
        setVolume: tt => {
          kt.volume(tt, Tt)
        },
        stop: () => {
          rt || (kt.stop(Tt), ft(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);