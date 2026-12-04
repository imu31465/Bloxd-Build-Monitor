export const id = 21;
export const ids = [21];
export const modules = {
  42882: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Bs
    });
    const fs = .4,
      Bs = function(ss, ds, xs, Bs) {
        let Gs, {
            localPlayerId: Ys
          } = Bs,
          Xs = !1,
          rs = null,
          Es = null,
          qs = null,
          Ns = 1,
          Ks = null,
          ws = 0,
          Ls = 0;

        function Vs() {
          if (Ks) {
            const ss = Ks;
            ss.fade(ss.getVolume(), 0, 500), setTimeout((() => {
              ss.stop()
            }), 500), Ks = null
          }
          Ls = 0
        }

        function Fs(ss) {
          var ds;
          if (!rs || Xs || null === Es) return void(Ks && Vs());
          const xs = Date.now();
          if (!Ks || xs - ws > 54e3) {
            if (Ks) {
              const ss = Ks;
              ss.fade(ss.getVolume(), 0, 2e3), setTimeout((() => {
                ss.stop()
              }), 2e3)
            }
            Ks = Gs.playSound(Ys, "crowdAmbience", fs, 1), ws = xs, Ls = fs
          }
          const Bs = function() {
              if (null === Es || null === qs || !rs) return 0;
              const ss = Gs.getPositionView(rs);
              if (!ss) return 0;
              const ds = Math.abs(ss[2] - Es),
                xs = Math.abs(ss[2] - qs),
                fs = Math.min(ds, xs);
              return Math.max(0, 1 - fs / Ns)
            }(),
            Fs = ss / 1e3;
          Ls += (fs + .6 * Bs - Ls) * Math.min(1, 2 * Fs), null === (ds = Ks) || void 0 === ds || ds.setRelativeVolume(Ls)
        }
        return {
          onCreate: ss => {
            Gs = ss
          },
          onReceivedMessageFromServer: (ss, ds) => {
            var xs;
            "ballState" === ss ? (rs = null !== (xs = ds.eId) && void 0 !== xs ? xs : null, rs || Vs()) : "frozen" === ss ? Xs = ds.frozen : "pitchInfo" === ss && (Es = ds.goalZRed, qs = ds.goalZBlue, Ns = Math.abs(qs - Es) / 2)
          },
          zE: ss => {
            Fs(ss)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);