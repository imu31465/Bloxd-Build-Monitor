export const id = 339;
export const ids = [339];
export const modules = {
  42899: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      playDocsSound: () => ck
    });
    var rk = jk(7872),
      Yk = jk(13244),
      Qk = jk(1543),
      wk = jk(13239);
    const Tk = new Map;

    function ck(kk, Rk, jk, ck, yk) {
      let Uk, Ak = 0;
      if (Rk) Uk = new rk.Howl({
        src: [`${Qk.clientSideServerUrls.staticUrl}/sounds/music/${kk}.mp3`],
        html5: !0,
        volume: jk
      });
      else {
        const Rk = (0, Yk.u)(kk);
        Ak = Rk.ms / 1e3, Uk = Tk.get(kk), Uk || (Uk = new rk.Howl({
          src: [...Rk.src],
          volume: 1
        }), Tk.set(kk, Uk))
      }
      const Ck = Rk ? Uk.play() : Uk.play(wk.d);
      (0, wk.f)(Uk, jk, Ck), ck > 0 && Uk.seek(ck, Ck);
      const Ek = () => {
        const kk = Uk.duration();
        return Rk || kk > 0 ? kk : Ak
      };
      let Gk = !1;
      const Lk = kk => {
          Gk || (Gk = !0, Uk.off("play", Dk, Ck), Uk.off("end", bk, Ck), Uk.off("loaderror", Ik), Uk.off("playerror", Bk, Ck), Rk && Uk.unload(), yk.onEnd(kk))
        },
        Dk = () => {
          yk.onPlay(Ek())
        },
        bk = () => {
          Lk(!1)
        },
        Bk = (Rk, jk) => {
          console.error(`Could not play docs sound ${kk}`, jk), Lk(!0)
        },
        Ik = (jk, rk) => {
          Rk || Tk.get(kk) !== Uk || (Tk.delete(kk), Uk.unload()), Bk(jk, rk)
        };
      return Uk.on("play", Dk, Ck), Uk.once("end", bk, Ck), Uk.once("loaderror", Ik), Uk.once("playerror", Bk, Ck), {
        pause: () => {
          Uk.pause(Ck)
        },
        resume: () => {
          Uk.play(Ck)
        },
        seek: kk => {
          const Rk = Ek(),
            jk = Math.max(kk, 0);
          Uk.seek(Rk > 0 ? Math.min(jk, Rk) : jk, Ck)
        },
        kS: () => {
          const kk = Uk.seek(Ck);
          return "number" === typeof kk ? Math.max(0, kk) : 0
        },
        getDuration: Ek,
        setVolume: kk => {
          (0, wk.f)(Uk, kk, Ck)
        },
        stop: () => {
          Gk || (Uk.stop(Ck), Lk(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);