export const id = 303;
export const ids = [303];
export const modules = {
  41309: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      playDocsSound: () => fx
    });
    var Kx = Hx(7234),
      rx = Hx(12032),
      vx = Hx(1404),
      Bx = Hx(12026);
    const ox = new Map;

    function fx(xx, Ex, Hx, fx, cx) {
      let Tx, px = 0;
      if (Ex) Tx = new Kx.Howl({
        src: [`${vx.clientSideServerUrls.staticUrl}/sounds/music/${xx}.mp3`],
        html5: !0,
        volume: Hx
      });
      else {
        const Ex = (0, rx.s)(xx);
        px = Ex.ms / 1e3, Tx = ox.get(xx), Tx || (Tx = new Kx.Howl({
          src: [...Ex.src],
          volume: 1
        }), ox.set(xx, Tx))
      }
      const hx = Ex ? Tx.play() : Tx.play(Bx.d);
      Tx.volume(Hx, hx), fx > 0 && Tx.seek(fx, hx);
      const Px = () => {
        const xx = Tx.duration();
        return Ex || xx > 0 ? xx : px
      };
      let Zx = !1;
      const jx = xx => {
          Zx || (Zx = !0, Tx.off("play", Yx, hx), Tx.off("end", Sx, hx), Tx.off("loaderror", Gx), Tx.off("playerror", dx, hx), Ex && Tx.unload(), cx.onEnd(xx))
        },
        Yx = () => {
          cx.onPlay(Px())
        },
        Sx = () => {
          jx(!1)
        },
        dx = (Ex, Hx) => {
          console.error(`Could not play docs sound ${xx}`, Hx), jx(!0)
        },
        Gx = (Hx, Kx) => {
          Ex || ox.get(xx) !== Tx || (ox.delete(xx), Tx.unload()), dx(Hx, Kx)
        };
      return Tx.on("play", Yx, hx), Tx.once("end", Sx, hx), Tx.once("loaderror", Gx), Tx.once("playerror", dx, hx), {
        pause: () => {
          Tx.pause(hx)
        },
        resume: () => {
          Tx.play(hx)
        },
        seek: xx => {
          const Ex = Px(),
            Hx = Math.max(xx, 0);
          Tx.seek(Ex > 0 ? Math.min(Hx, Ex) : Hx, hx)
        },
        kG: () => {
          const xx = Tx.seek(hx);
          return "number" === typeof xx ? Math.max(0, xx) : 0
        },
        getDuration: Px,
        setVolume: xx => {
          Tx.volume(xx, hx)
        },
        stop: () => {
          Zx || (Tx.stop(hx), jx(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);