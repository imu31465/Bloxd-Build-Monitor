export const id = 19;
export const ids = [19];
export const modules = {
  40971: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => qt
    });
    const dt = .4,
      qt = function(tt, jt, bt, qt) {
        let Kt, {
            localPlayerId: Wt
          } = qt,
          Dt = !1,
          Qt = null,
          Ct = null,
          Jt = null,
          Vt = 1,
          pt = null,
          It = 0,
          Tt = 0;

        function nt() {
          if (pt) {
            const tt = pt;
            tt.fade(tt.getVolume(), 0, 500), setTimeout((() => {
              tt.stop()
            }), 500), pt = null
          }
          Tt = 0
        }

        function ot(tt) {
          var jt;
          if (!Qt || Dt || null === Ct) return void(pt && nt());
          const bt = Date.now();
          if (!pt || bt - It > 54e3) {
            if (pt) {
              const tt = pt;
              tt.fade(tt.getVolume(), 0, 2e3), setTimeout((() => {
                tt.stop()
              }), 2e3)
            }
            pt = Kt.playSound(Wt, "crowdAmbience", dt, 1), It = bt, Tt = dt
          }
          const qt = function() {
              if (null === Ct || null === Jt || !Qt) return 0;
              const tt = Kt.getPositionView(Qt);
              if (!tt) return 0;
              const jt = Math.abs(tt[2] - Ct),
                bt = Math.abs(tt[2] - Jt),
                dt = Math.min(jt, bt);
              return Math.max(0, 1 - dt / Vt)
            }(),
            ot = tt / 1e3;
          Tt += (dt + .6 * qt - Tt) * Math.min(1, 2 * ot), null === (jt = pt) || void 0 === jt || jt.setRelativeVolume(Tt)
        }
        return {
          onCreate: tt => {
            Kt = tt
          },
          onReceivedMessageFromServer: (tt, jt) => {
            var bt;
            "ballState" === tt ? (Qt = null !== (bt = jt.eId) && void 0 !== bt ? bt : null, Qt || nt()) : "frozen" === tt ? Dt = jt.frozen : "pitchInfo" === tt && (Ct = jt.goalZRed, Jt = jt.goalZBlue, Vt = Math.abs(Jt - Ct) / 2)
          },
          BJ: tt => {
            ot(tt)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);