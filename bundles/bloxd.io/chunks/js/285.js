export const id = 285;
export const ids = [285];
export const modules = {
  41627: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      playDocsSound: () => Qt
    });
    var dt = bt(5645),
      qt = bt(37816),
      Kt = bt(1215),
      Wt = bt(37825);
    const Dt = new Map;

    function Qt(tt, jt, bt, Qt, Ct) {
      let Jt, Vt = 0;
      if (jt) Jt = new dt.Howl({
        src: [`${Kt.clientSideServerUrls.staticUrl}/sounds/music/${tt}.mp3`],
        html5: !0,
        volume: bt
      });
      else {
        const jt = (0, qt.p)(tt);
        Vt = jt.ms / 1e3, Jt = Dt.get(tt), Jt || (Jt = new dt.Howl({
          src: [...jt.src],
          volume: 1
        }), Dt.set(tt, Jt))
      }
      const pt = jt ? Jt.play() : Jt.play(Wt.d);
      Jt.volume(bt, pt), Qt > 0 && Jt.seek(Qt, pt);
      const It = () => {
        const tt = Jt.duration();
        return jt || tt > 0 ? tt : Vt
      };
      let Tt = !1;
      const nt = tt => {
          Tt || (Tt = !0, Jt.off("play", ot, pt), Jt.off("end", rt, pt), Jt.off("loaderror", Rt), Jt.off("playerror", it, pt), jt && Jt.unload(), Ct.onEnd(tt))
        },
        ot = () => {
          Ct.onPlay(It())
        },
        rt = () => {
          nt(!1)
        },
        it = (jt, bt) => {
          console.error(`Could not play docs sound ${tt}`, bt), nt(!0)
        },
        Rt = (bt, dt) => {
          jt || Dt.get(tt) !== Jt || (Dt.delete(tt), Jt.unload()), it(bt, dt)
        };
      return Jt.on("play", ot, pt), Jt.once("end", rt, pt), Jt.once("loaderror", Rt), Jt.once("playerror", it, pt), {
        pause: () => {
          Jt.pause(pt)
        },
        resume: () => {
          Jt.play(pt)
        },
        seek: tt => {
          const jt = It(),
            bt = Math.max(tt, 0);
          Jt.seek(jt > 0 ? Math.min(bt, jt) : bt, pt)
        },
        zB: () => {
          const tt = Jt.seek(pt);
          return "number" === typeof tt ? Math.max(0, tt) : 0
        },
        getDuration: It,
        setVolume: tt => {
          Jt.volume(tt, pt)
        },
        stop: () => {
          Tt || (Jt.stop(pt), nt(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);