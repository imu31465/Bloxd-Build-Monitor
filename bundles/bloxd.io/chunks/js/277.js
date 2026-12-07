export const id = 277;
export const ids = [277];
export const modules = {
  39636: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      capturePreviewPicture: () => cx,
      holdPreviewsLow: () => wx,
      openLiveFigure: () => Ix,
      pageRenderBackend: () => ax,
      rasterNametag: () => kx.rasterNametag,
      yoursOnly: () => sx
    });
    var Zx = gx(37019),
      Px = gx(37004),
      Ux = gx(4809),
      bx = gx(5544),
      Fx = gx(39262),
      fx = gx(39277),
      zx = gx(39280),
      kx = gx(39283);
    const sx = !0;

    function ax() {
      return "js"
    }

    function wx() {
      return () => {}
    }

    function Nx() {
      return new Promise((xx => {
        requestAnimationFrame((() => {
          xx()
        }))
      }))
    }
    const lx = {
      resize: () => {},
      turn: () => {},
      readHitMask: () => {},
      hitMask: () => null,
      close: () => {}
    };

    function Ix(xx, px, gx, kx) {
      let sx;
      try {
        sx = Px.g.openCharacter(xx, "player")
      } catch (Yx) {
        return console.warn("[loading-character] your figure couldn't open", Yx), lx
      }
      let ax = !1,
        wx = {
          alpha: Zx.d.player.yaw,
          beta: Zx.d.player.pitch
        },
        Ix = null,
        cx = 0;
      const vx = () => !ax && sx.isReady(),
        dx = () => sx.dev.canvas();
      return sx.ready.then((() => !ax && (sx.playEmote(null), (0, zx.f)(sx, px, (xx => {
        xx()
      }))))).then((async xx => {
        vx() && await async function(xx, px, gx) {
          for (let Zx = gx; Zx > 0; Zx--) {
            if (await Nx(), !px()) return !1;
            const gx = xx();
            if (gx.isConnected && (0, fx.e)(gx)) return !0
          }
          return !1
        }(dx, vx, zx.b) && (gx(!0), xx && await async function(xx, px, gx) {
          for (let Zx = zx.b; Zx > 0; Zx--) {
            if (!px() || !xx().isConnected) return;
            const Zx = (0, Fx.c)(xx()),
              Px = (0, Fx.o)(Zx);
            if (null === Px) return;
            if ("gs" === gx.wanted(Px.height)) return void gx.gs();
            const Ux = (0, bx.s)(),
              fx = (0, Fx.k)(Zx);
            if (null !== fx) return void gx.taken(fx, Px.height, Ux);
            await Nx()
          }
        }(dx, vx, kx))
      })).catch((xx => {
        console.warn("[loading-character] your figure couldn't draw", xx)
      })), {
        resize: (xx, px) => {
          sx.resize(xx, px)
        },
        turn: (xx, px) => {
          vx() && (wx = (0, Ux.j)(wx, xx, px), sx.setOrbit({
            yaw: wx.alpha,
            pitch: wx.beta
          }))
        },
        readHitMask: () => {
          const xx = ++cx;
          (async () => {
            for (let px = zx.b; px > 0; px--) {
              if (await Nx(), !vx() || xx !== cx) return;
              const px = dx(),
                gx = px.isConnected ? (0, fx.f)(px) : null;
              if (null !== gx) return void(Ix = gx)
            }
          })()
        },
        hitMask: () => Ix,
        close: () => {
          ax = !0, sx.close()
        }
      }
    }
    async function cx(xx, px) {
      await Nx();
      for (let gx = zx.b; gx > 0; gx--) {
        if (await Nx(), !px() || !xx.isConnected) return null;
        const gx = (0, Fx.k)((0, Fx.c)(xx));
        if (null !== gx) return gx
      }
      return null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);