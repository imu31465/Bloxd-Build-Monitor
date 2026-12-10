export const id = 22;
export const ids = [22];
export const modules = {
  64305: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => xr
    });
    const mr = .4,
      xr = function(rr, Wr, or, xr) {
        let Vr, {
            localPlayerId: Zr
          } = xr,
          dr = !1,
          Rr = null,
          gr = null,
          Xr = null,
          nr = 1,
          Sr = null,
          Er = 0,
          Br = 0;

        function Nr() {
          if (Sr) {
            const rr = Sr;
            rr.fade(rr.getVolume(), 0, 500), setTimeout((() => {
              rr.stop()
            }), 500), Sr = null
          }
          Br = 0
        }

        function Ur(rr) {
          var Wr;
          if (!Rr || dr || null === gr) return void(Sr && Nr());
          const or = Date.now();
          if (!Sr || or - Er > 54e3) {
            if (Sr) {
              const rr = Sr;
              rr.fade(rr.getVolume(), 0, 2e3), setTimeout((() => {
                rr.stop()
              }), 2e3)
            }
            Sr = Vr.playSound(Zr, "crowdAmbience", mr, 1), Er = or, Br = mr
          }
          const xr = function() {
              if (null === gr || null === Xr || !Rr) return 0;
              const rr = Vr.getPositionView(Rr);
              if (!rr) return 0;
              const Wr = Math.abs(rr[2] - gr),
                or = Math.abs(rr[2] - Xr),
                mr = Math.min(Wr, or);
              return Math.max(0, 1 - mr / nr)
            }(),
            Ur = rr / 1e3;
          Br += (mr + .6 * xr - Br) * Math.min(1, 2 * Ur), null === (Wr = Sr) || void 0 === Wr || Wr.setRelativeVolume(Br)
        }
        return {
          onCreate: rr => {
            Vr = rr
          },
          onReceivedMessageFromServer: (rr, Wr) => {
            var or;
            "ballState" === rr ? (Rr = null !== (or = Wr.eId) && void 0 !== or ? or : null, Rr || Nr()) : "frozen" === rr ? dr = Wr.frozen : "pitchInfo" === rr && (gr = Wr.goalZRed, Xr = Wr.goalZBlue, nr = Math.abs(Xr - gr) / 2)
          },
          yn: rr => {
            Ur(rr)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);