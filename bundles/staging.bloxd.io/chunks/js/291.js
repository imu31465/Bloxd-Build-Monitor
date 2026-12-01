export const id = 291;
export const ids = [291];
export const modules = {
  42513: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      playDocsSound: () => tx
    });
    var rx = Ox(6030),
      Kx = Ox(38772),
      hx = Ox(1373),
      cx = Ox(38781);
    const Jx = new Map;

    function tx(xx, Hx, Ox, tx, Sx) {
      let Dx, ox = 0;
      if (Hx) Dx = new rx.Howl({
        src: [`${hx.clientSideServerUrls.staticUrl}/sounds/music/${xx}.mp3`],
        html5: !0,
        volume: Ox
      });
      else {
        const Hx = (0, Kx.v)(xx);
        ox = Hx.ms / 1e3, Dx = Jx.get(xx), Dx || (Dx = new rx.Howl({
          src: [...Hx.src],
          volume: 1
        }), Jx.set(xx, Dx))
      }
      const ix = Hx ? Dx.play() : Dx.play(cx.c);
      Dx.volume(Ox, ix), tx > 0 && Dx.seek(tx, ix);
      const Xx = () => {
        const xx = Dx.duration();
        return Hx || xx > 0 ? xx : ox
      };
      let Ix = !1;
      const jx = xx => {
          Ix || (Ix = !0, Dx.off("play", Nx, ix), Dx.off("end", Ax, ix), Dx.off("loaderror", Tx), Dx.off("playerror", fx, ix), Hx && Dx.unload(), Sx.onEnd(xx))
        },
        Nx = () => {
          Sx.onPlay(Xx())
        },
        Ax = () => {
          jx(!1)
        },
        fx = (Hx, Ox) => {
          console.error(`Could not play docs sound ${xx}`, Ox), jx(!0)
        },
        Tx = (Ox, rx) => {
          Hx || Jx.get(xx) !== Dx || (Jx.delete(xx), Dx.unload()), fx(Ox, rx)
        };
      return Dx.on("play", Nx, ix), Dx.once("end", Ax, ix), Dx.once("loaderror", Tx), Dx.once("playerror", fx, ix), {
        pause: () => {
          Dx.pause(ix)
        },
        resume: () => {
          Dx.play(ix)
        },
        seek: xx => {
          const Hx = Xx(),
            Ox = Math.max(xx, 0);
          Dx.seek(Hx > 0 ? Math.min(Ox, Hx) : Ox, ix)
        },
        fW: () => {
          const xx = Dx.seek(ix);
          return "number" === typeof xx ? Math.max(0, xx) : 0
        },
        getDuration: Xx,
        setVolume: xx => {
          Dx.volume(xx, ix)
        },
        stop: () => {
          Ix || (Dx.stop(ix), jx(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);