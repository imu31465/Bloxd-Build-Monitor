export const id = 21;
export const ids = [21];
export const modules = {
  42740: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => os
    });
    const ks = .4,
      os = function(ss, Cs, ts, os) {
        let Es, {
            localPlayerId: Ps
          } = os,
          Os = !1,
          zs = null,
          hs = null,
          ps = null,
          xs = 1,
          Ds = null,
          qs = 0,
          fs = 0;

        function Hs() {
          if (Ds) {
            const ss = Ds;
            ss.fade(ss.getVolume(), 0, 500), setTimeout((() => {
              ss.stop()
            }), 500), Ds = null
          }
          fs = 0
        }

        function Ts(ss) {
          var Cs;
          if (!zs || Os || null === hs) return void(Ds && Hs());
          const ts = Date.now();
          if (!Ds || ts - qs > 54e3) {
            if (Ds) {
              const ss = Ds;
              ss.fade(ss.getVolume(), 0, 2e3), setTimeout((() => {
                ss.stop()
              }), 2e3)
            }
            Ds = Es.playSound(Ps, "crowdAmbience", ks, 1), qs = ts, fs = ks
          }
          const os = function() {
              if (null === hs || null === ps || !zs) return 0;
              const ss = Es.getPositionView(zs);
              if (!ss) return 0;
              const Cs = Math.abs(ss[2] - hs),
                ts = Math.abs(ss[2] - ps),
                ks = Math.min(Cs, ts);
              return Math.max(0, 1 - ks / xs)
            }(),
            Ts = ss / 1e3;
          fs += (ks + .6 * os - fs) * Math.min(1, 2 * Ts), null === (Cs = Ds) || void 0 === Cs || Cs.setRelativeVolume(fs)
        }
        return {
          onCreate: ss => {
            Es = ss
          },
          onReceivedMessageFromServer: (ss, Cs) => {
            var ts;
            "ballState" === ss ? (zs = null !== (ts = Cs.eId) && void 0 !== ts ? ts : null, zs || Hs()) : "frozen" === ss ? Os = Cs.frozen : "pitchInfo" === ss && (hs = Cs.goalZRed, ps = Cs.goalZBlue, xs = Math.abs(ps - hs) / 2)
          },
          kD: ss => {
            Ts(ss)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);