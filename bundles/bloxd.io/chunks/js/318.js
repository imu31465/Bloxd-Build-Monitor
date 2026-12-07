export const id = 318;
export const ids = [318];
export const modules = {
  43944: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      playDocsSound: () => fx
    });
    var Zx = gx(6900),
      Px = gx(39782),
      Ux = gx(1444),
      bx = gx(39788);
    const Fx = new Map;

    function fx(xx, px, gx, fx, zx) {
      let kx, sx = 0;
      if (px) kx = new Zx.Howl({
        src: [`${Ux.clientSideServerUrls.staticUrl}/sounds/music/${xx}.mp3`],
        html5: !0,
        volume: gx
      });
      else {
        const px = (0, Px.w)(xx);
        sx = px.ms / 1e3, kx = Fx.get(xx), kx || (kx = new Zx.Howl({
          src: [...px.src],
          volume: 1
        }), Fx.set(xx, kx))
      }
      const ax = px ? kx.play() : kx.play(bx.c);
      kx.volume(gx, ax), fx > 0 && kx.seek(fx, ax);
      const wx = () => {
        const xx = kx.duration();
        return px || xx > 0 ? xx : sx
      };
      let Nx = !1;
      const lx = xx => {
          Nx || (Nx = !0, kx.off("play", Ix, ax), kx.off("end", cx, ax), kx.off("loaderror", dx), kx.off("playerror", vx, ax), px && kx.unload(), zx.onEnd(xx))
        },
        Ix = () => {
          zx.onPlay(wx())
        },
        cx = () => {
          lx(!1)
        },
        vx = (px, gx) => {
          console.error(`Could not play docs sound ${xx}`, gx), lx(!0)
        },
        dx = (gx, Zx) => {
          px || Fx.get(xx) !== kx || (Fx.delete(xx), kx.unload()), vx(gx, Zx)
        };
      return kx.on("play", Ix, ax), kx.once("end", cx, ax), kx.once("loaderror", dx), kx.once("playerror", vx, ax), {
        pause: () => {
          kx.pause(ax)
        },
        resume: () => {
          kx.play(ax)
        },
        seek: xx => {
          const px = wx(),
            gx = Math.max(xx, 0);
          kx.seek(px > 0 ? Math.min(gx, px) : gx, ax)
        },
        Qq: () => {
          const xx = kx.seek(ax);
          return "number" === typeof xx ? Math.max(0, xx) : 0
        },
        getDuration: wx,
        setVolume: xx => {
          kx.volume(xx, ax)
        },
        stop: () => {
          Nx || (kx.stop(ax), lx(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);