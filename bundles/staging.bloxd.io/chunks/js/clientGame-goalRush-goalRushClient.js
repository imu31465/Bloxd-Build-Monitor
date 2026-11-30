export const id = 19;
export const ids = [19];
export const modules = {
  41515: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => ws
    });
    const Ts = .4,
      ws = function(ss, Qs, fs, ws) {
        let Ds, {
            localPlayerId: Ks
          } = ws,
          ls = !1,
          Fs = null,
          vs = null,
          Us = null,
          Hs = 1,
          as = null,
          Bs = 0,
          Os = 0;

        function As() {
          if (as) {
            const ss = as;
            ss.fade(ss.getVolume(), 0, 500), setTimeout((() => {
              ss.stop()
            }), 500), as = null
          }
          Os = 0
        }

        function Ms(ss) {
          var Qs;
          if (!Fs || ls || null === vs) return void(as && As());
          const fs = Date.now();
          if (!as || fs - Bs > 54e3) {
            if (as) {
              const ss = as;
              ss.fade(ss.getVolume(), 0, 2e3), setTimeout((() => {
                ss.stop()
              }), 2e3)
            }
            as = Ds.playSound(Ks, "crowdAmbience", Ts, 1), Bs = fs, Os = Ts
          }
          const ws = function() {
              if (null === vs || null === Us || !Fs) return 0;
              const ss = Ds.getPositionView(Fs);
              if (!ss) return 0;
              const Qs = Math.abs(ss[2] - vs),
                fs = Math.abs(ss[2] - Us),
                Ts = Math.min(Qs, fs);
              return Math.max(0, 1 - Ts / Hs)
            }(),
            Ms = ss / 1e3;
          Os += (Ts + .6 * ws - Os) * Math.min(1, 2 * Ms), null === (Qs = as) || void 0 === Qs || Qs.setRelativeVolume(Os)
        }
        return {
          onCreate: ss => {
            Ds = ss
          },
          onReceivedMessageFromServer: (ss, Qs) => {
            var fs;
            "ballState" === ss ? (Fs = null !== (fs = Qs.eId) && void 0 !== fs ? fs : null, Fs || As()) : "frozen" === ss ? ls = Qs.frozen : "pitchInfo" === ss && (vs = Qs.goalZRed, Us = Qs.goalZBlue, Hs = Math.abs(Us - vs) / 2)
          },
          kH: ss => {
            Ms(ss)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);