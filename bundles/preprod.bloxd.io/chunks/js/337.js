export const id = 337;
export const ids = [337];
export const modules = {
  43713: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      playDocsSound: () => Gk
    });
    var Xk = Ck(8679),
      Sk = Ck(14288),
      Tk = Ck(1522),
      wk = Ck(14273);
    const ik = new Map;

    function Gk(kk, ek, Ck, Gk, Vk) {
      let Yk, dk = 0;
      if (ek) Yk = new Xk.Howl({
        src: [`${Tk.clientSideServerUrls.staticUrl}/sounds/music/${kk}.mp3`],
        html5: !0,
        volume: Ck
      });
      else {
        const ek = (0, Sk.q)(kk);
        dk = ek.ms / 1e3, Yk = ik.get(kk), Yk || (Yk = new Xk.Howl({
          src: [...ek.src],
          volume: 1
        }), ik.set(kk, Yk))
      }
      const uk = ek ? Yk.play() : Yk.play(wk.b);
      (0, wk.f)(Yk, Ck, uk), Gk > 0 && Yk.seek(Gk, uk);
      const Kk = () => {
        const kk = Yk.duration();
        return ek || kk > 0 ? kk : dk
      };
      let Qk = !1;
      const Jk = kk => {
          Qk || (Qk = !0, Yk.off("play", Pk, uk), Yk.off("end", xk, uk), Yk.off("loaderror", Ak), Yk.off("playerror", ck, uk), ek && Yk.unload(), Vk.onEnd(kk))
        },
        Pk = () => {
          Vk.onPlay(Kk())
        },
        xk = () => {
          Jk(!1)
        },
        ck = (ek, Ck) => {
          console.error(`Could not play docs sound ${kk}`, Ck), Jk(!0)
        },
        Ak = (Ck, Xk) => {
          ek || ik.get(kk) !== Yk || (ik.delete(kk), Yk.unload()), ck(Ck, Xk)
        };
      return Yk.on("play", Pk, uk), Yk.once("end", xk, uk), Yk.once("loaderror", Ak), Yk.once("playerror", ck, uk), {
        pause: () => {
          Yk.pause(uk)
        },
        resume: () => {
          Yk.play(uk)
        },
        seek: kk => {
          const ek = Kk(),
            Ck = Math.max(kk, 0);
          Yk.seek(ek > 0 ? Math.min(Ck, ek) : Ck, uk)
        },
        Fy: () => {
          const kk = Yk.seek(uk);
          return "number" === typeof kk ? Math.max(0, kk) : 0
        },
        getDuration: Kk,
        setVolume: kk => {
          (0, wk.f)(Yk, kk, uk)
        },
        stop: () => {
          Qk || (Yk.stop(uk), Jk(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);