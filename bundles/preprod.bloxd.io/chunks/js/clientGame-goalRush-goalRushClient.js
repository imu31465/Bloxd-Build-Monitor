export const id = 22;
export const ids = [22];
export const modules = {
  64519: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => rx
    });
    const Kx = .4,
      rx = function(xx, Ex, Hx, rx) {
        let vx, {
            localPlayerId: Bx
          } = rx,
          ox = !1,
          fx = null,
          cx = null,
          Tx = null,
          px = 1,
          hx = null,
          Px = 0,
          Zx = 0;

        function jx() {
          if (hx) {
            const xx = hx;
            xx.fade(xx.getVolume(), 0, 500), setTimeout((() => {
              xx.stop()
            }), 500), hx = null
          }
          Zx = 0
        }

        function Yx(xx) {
          var Ex;
          if (!fx || ox || null === cx) return void(hx && jx());
          const Hx = Date.now();
          if (!hx || Hx - Px > 54e3) {
            if (hx) {
              const xx = hx;
              xx.fade(xx.getVolume(), 0, 2e3), setTimeout((() => {
                xx.stop()
              }), 2e3)
            }
            hx = vx.playSound(Bx, "crowdAmbience", Kx, 1), Px = Hx, Zx = Kx
          }
          const rx = function() {
              if (null === cx || null === Tx || !fx) return 0;
              const xx = vx.getPositionView(fx);
              if (!xx) return 0;
              const Ex = Math.abs(xx[2] - cx),
                Hx = Math.abs(xx[2] - Tx),
                Kx = Math.min(Ex, Hx);
              return Math.max(0, 1 - Kx / px)
            }(),
            Yx = xx / 1e3;
          Zx += (Kx + .6 * rx - Zx) * Math.min(1, 2 * Yx), null === (Ex = hx) || void 0 === Ex || Ex.setRelativeVolume(Zx)
        }
        return {
          onCreate: xx => {
            vx = xx
          },
          onReceivedMessageFromServer: (xx, Ex) => {
            var Hx;
            "ballState" === xx ? (fx = null !== (Hx = Ex.eId) && void 0 !== Hx ? Hx : null, fx || jx()) : "frozen" === xx ? ox = Ex.frozen : "pitchInfo" === xx && (cx = Ex.goalZRed, Tx = Ex.goalZBlue, px = Math.abs(Tx - cx) / 2)
          },
          zp: xx => {
            Yx(xx)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);