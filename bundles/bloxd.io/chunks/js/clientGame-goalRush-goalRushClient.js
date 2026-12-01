export const id = 19;
export const ids = [19];
export const modules = {
  41847: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Kx
    });
    const rx = .4,
      Kx = function(xx, Hx, Ox, Kx) {
        let hx, {
            localPlayerId: cx
          } = Kx,
          Jx = !1,
          tx = null,
          Sx = null,
          Dx = null,
          ox = 1,
          ix = null,
          Xx = 0,
          Ix = 0;

        function jx() {
          if (ix) {
            const xx = ix;
            xx.fade(xx.getVolume(), 0, 500), setTimeout((() => {
              xx.stop()
            }), 500), ix = null
          }
          Ix = 0
        }

        function Nx(xx) {
          var Hx;
          if (!tx || Jx || null === Sx) return void(ix && jx());
          const Ox = Date.now();
          if (!ix || Ox - Xx > 54e3) {
            if (ix) {
              const xx = ix;
              xx.fade(xx.getVolume(), 0, 2e3), setTimeout((() => {
                xx.stop()
              }), 2e3)
            }
            ix = hx.playSound(cx, "crowdAmbience", rx, 1), Xx = Ox, Ix = rx
          }
          const Kx = function() {
              if (null === Sx || null === Dx || !tx) return 0;
              const xx = hx.getPositionView(tx);
              if (!xx) return 0;
              const Hx = Math.abs(xx[2] - Sx),
                Ox = Math.abs(xx[2] - Dx),
                rx = Math.min(Hx, Ox);
              return Math.max(0, 1 - rx / ox)
            }(),
            Nx = xx / 1e3;
          Ix += (rx + .6 * Kx - Ix) * Math.min(1, 2 * Nx), null === (Hx = ix) || void 0 === Hx || Hx.setRelativeVolume(Ix)
        }
        return {
          onCreate: xx => {
            hx = xx
          },
          onReceivedMessageFromServer: (xx, Hx) => {
            var Ox;
            "ballState" === xx ? (tx = null !== (Ox = Hx.eId) && void 0 !== Ox ? Ox : null, tx || jx()) : "frozen" === xx ? Jx = Hx.frozen : "pitchInfo" === xx && (Sx = Hx.goalZRed, Dx = Hx.goalZBlue, ox = Math.abs(Dx - Sx) / 2)
          },
          xi: xx => {
            Nx(xx)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);