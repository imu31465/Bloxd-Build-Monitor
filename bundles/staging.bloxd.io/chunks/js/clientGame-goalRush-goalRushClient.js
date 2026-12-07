export const id = 21;
export const ids = [21];
export const modules = {
  43293: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Px
    });
    const Zx = .4,
      Px = function(xx, px, gx, Px) {
        let Ux, {
            localPlayerId: bx
          } = Px,
          Fx = !1,
          fx = null,
          zx = null,
          kx = null,
          sx = 1,
          ax = null,
          wx = 0,
          Nx = 0;

        function lx() {
          if (ax) {
            const xx = ax;
            xx.fade(xx.getVolume(), 0, 500), setTimeout((() => {
              xx.stop()
            }), 500), ax = null
          }
          Nx = 0
        }

        function Ix(xx) {
          var px;
          if (!fx || Fx || null === zx) return void(ax && lx());
          const gx = Date.now();
          if (!ax || gx - wx > 54e3) {
            if (ax) {
              const xx = ax;
              xx.fade(xx.getVolume(), 0, 2e3), setTimeout((() => {
                xx.stop()
              }), 2e3)
            }
            ax = Ux.playSound(bx, "crowdAmbience", Zx, 1), wx = gx, Nx = Zx
          }
          const Px = function() {
              if (null === zx || null === kx || !fx) return 0;
              const xx = Ux.getPositionView(fx);
              if (!xx) return 0;
              const px = Math.abs(xx[2] - zx),
                gx = Math.abs(xx[2] - kx),
                Zx = Math.min(px, gx);
              return Math.max(0, 1 - Zx / sx)
            }(),
            Ix = xx / 1e3;
          Nx += (Zx + .6 * Px - Nx) * Math.min(1, 2 * Ix), null === (px = ax) || void 0 === px || px.setRelativeVolume(Nx)
        }
        return {
          onCreate: xx => {
            Ux = xx
          },
          onReceivedMessageFromServer: (xx, px) => {
            var gx;
            "ballState" === xx ? (fx = null !== (gx = px.eId) && void 0 !== gx ? gx : null, fx || lx()) : "frozen" === xx ? Fx = px.frozen : "pitchInfo" === xx && (zx = px.goalZRed, kx = px.goalZBlue, sx = Math.abs(kx - zx) / 2)
          },
          Hs: xx => {
            Ix(xx)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);