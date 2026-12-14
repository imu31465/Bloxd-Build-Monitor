export const id = 22;
export const ids = [22];
export const modules = {
  65679: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Tp
    });
    const Zp = .4,
      Tp = function(pp, op, gp, Tp) {
        let zp, {
            localPlayerId: Op
          } = Tp,
          Dp = !1,
          ap = null,
          Bp = null,
          Ip = null,
          lp = 1,
          bp = null,
          jp = 0,
          qp = 0;

        function Cp() {
          if (bp) {
            const pp = bp;
            pp.fade(pp.getVolume(), 0, 500), setTimeout((() => {
              pp.stop()
            }), 500), bp = null
          }
          qp = 0
        }

        function ip(pp) {
          var op;
          if (!ap || Dp || null === Bp) return void(bp && Cp());
          const gp = Date.now();
          if (!bp || gp - jp > 54e3) {
            if (bp) {
              const pp = bp;
              pp.fade(pp.getVolume(), 0, 2e3), setTimeout((() => {
                pp.stop()
              }), 2e3)
            }
            bp = zp.playSound(Op, "crowdAmbience", Zp, 1), jp = gp, qp = Zp
          }
          const Tp = function() {
              if (null === Bp || null === Ip || !ap) return 0;
              const pp = zp.getPositionView(ap);
              if (!pp) return 0;
              const op = Math.abs(pp[2] - Bp),
                gp = Math.abs(pp[2] - Ip),
                Zp = Math.min(op, gp);
              return Math.max(0, 1 - Zp / lp)
            }(),
            ip = pp / 1e3;
          qp += (Zp + .6 * Tp - qp) * Math.min(1, 2 * ip), null === (op = bp) || void 0 === op || op.setRelativeVolume(qp)
        }
        return {
          onCreate: pp => {
            zp = pp
          },
          onReceivedMessageFromServer: (pp, op) => {
            var gp;
            "ballState" === pp ? (ap = null !== (gp = op.eId) && void 0 !== gp ? gp : null, ap || Cp()) : "frozen" === pp ? Dp = op.frozen : "pitchInfo" === pp && (Bp = op.goalZRed, Ip = op.goalZBlue, lp = Math.abs(Ip - Bp) / 2)
          },
          Ll: pp => {
            ip(pp)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);