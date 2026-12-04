export const id = 21;
export const ids = [21];
export const modules = {
  42657: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => as
    });
    const Ps = .4,
      as = function(ss, Ms, qs, as) {
        let Ys, {
            localPlayerId: bs
          } = as,
          gs = !1,
          vs = null,
          Fs = null,
          zs = null,
          Xs = 1,
          ds = null,
          os = 0,
          Bs = 0;

        function Os() {
          if (ds) {
            const ss = ds;
            ss.fade(ss.getVolume(), 0, 500), setTimeout((() => {
              ss.stop()
            }), 500), ds = null
          }
          Bs = 0
        }

        function is(ss) {
          var Ms;
          if (!vs || gs || null === Fs) return void(ds && Os());
          const qs = Date.now();
          if (!ds || qs - os > 54e3) {
            if (ds) {
              const ss = ds;
              ss.fade(ss.getVolume(), 0, 2e3), setTimeout((() => {
                ss.stop()
              }), 2e3)
            }
            ds = Ys.playSound(bs, "crowdAmbience", Ps, 1), os = qs, Bs = Ps
          }
          const as = function() {
              if (null === Fs || null === zs || !vs) return 0;
              const ss = Ys.getPositionView(vs);
              if (!ss) return 0;
              const Ms = Math.abs(ss[2] - Fs),
                qs = Math.abs(ss[2] - zs),
                Ps = Math.min(Ms, qs);
              return Math.max(0, 1 - Ps / Xs)
            }(),
            is = ss / 1e3;
          Bs += (Ps + .6 * as - Bs) * Math.min(1, 2 * is), null === (Ms = ds) || void 0 === Ms || Ms.setRelativeVolume(Bs)
        }
        return {
          onCreate: ss => {
            Ys = ss
          },
          onReceivedMessageFromServer: (ss, Ms) => {
            var qs;
            "ballState" === ss ? (vs = null !== (qs = Ms.eId) && void 0 !== qs ? qs : null, vs || Os()) : "frozen" === ss ? gs = Ms.frozen : "pitchInfo" === ss && (Fs = Ms.goalZRed, zs = Ms.goalZBlue, Xs = Math.abs(zs - Fs) / 2)
          },
          iX: ss => {
            is(ss)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);