export const id = 21;
export const ids = [21];
export const modules = {
  43621: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => ns
    });
    const us = .4,
      ns = function(ss, ws, Gs, ns) {
        let cs, {
            localPlayerId: Es
          } = ns,
          Ks = !1,
          bs = null,
          os = null,
          Zs = null,
          Us = 1,
          Ps = null,
          xs = 0,
          qs = 0;

        function ks() {
          if (Ps) {
            const ss = Ps;
            ss.fade(ss.getVolume(), 0, 500), setTimeout((() => {
              ss.stop()
            }), 500), Ps = null
          }
          qs = 0
        }

        function Qs(ss) {
          var ws;
          if (!bs || Ks || null === os) return void(Ps && ks());
          const Gs = Date.now();
          if (!Ps || Gs - xs > 54e3) {
            if (Ps) {
              const ss = Ps;
              ss.fade(ss.getVolume(), 0, 2e3), setTimeout((() => {
                ss.stop()
              }), 2e3)
            }
            Ps = cs.playSound(Es, "crowdAmbience", us, 1), xs = Gs, qs = us
          }
          const ns = function() {
              if (null === os || null === Zs || !bs) return 0;
              const ss = cs.getPositionView(bs);
              if (!ss) return 0;
              const ws = Math.abs(ss[2] - os),
                Gs = Math.abs(ss[2] - Zs),
                us = Math.min(ws, Gs);
              return Math.max(0, 1 - us / Us)
            }(),
            Qs = ss / 1e3;
          qs += (us + .6 * ns - qs) * Math.min(1, 2 * Qs), null === (ws = Ps) || void 0 === ws || ws.setRelativeVolume(qs)
        }
        return {
          onCreate: ss => {
            cs = ss
          },
          onReceivedMessageFromServer: (ss, ws) => {
            var Gs;
            "ballState" === ss ? (bs = null !== (Gs = ws.eId) && void 0 !== Gs ? Gs : null, bs || ks()) : "frozen" === ss ? Ks = ws.frozen : "pitchInfo" === ss && (os = ws.goalZRed, Zs = ws.goalZBlue, Us = Math.abs(Zs - os) / 2)
          },
          vo: ss => {
            Qs(ss)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);