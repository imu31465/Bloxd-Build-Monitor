export const id = 21;
export const ids = [21];
export const modules = {
  43251: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Vb
    });
    const Yb = .4,
      Vb = function(bb, Lb, Qb, Vb) {
        let Hb, {
            localPlayerId: Sb
          } = Vb,
          rb = !1,
          fb = null,
          mb = null,
          Ab = null,
          Fb = 1,
          wb = null,
          Xb = 0,
          Gb = 0;

        function Tb() {
          if (wb) {
            const bb = wb;
            bb.fade(bb.getVolume(), 0, 500), setTimeout((() => {
              bb.stop()
            }), 500), wb = null
          }
          Gb = 0
        }

        function kb(bb) {
          var Lb;
          if (!fb || rb || null === mb) return void(wb && Tb());
          const Qb = Date.now();
          if (!wb || Qb - Xb > 54e3) {
            if (wb) {
              const bb = wb;
              bb.fade(bb.getVolume(), 0, 2e3), setTimeout((() => {
                bb.stop()
              }), 2e3)
            }
            wb = Hb.playSound(Sb, "crowdAmbience", Yb, 1), Xb = Qb, Gb = Yb
          }
          const Vb = function() {
              if (null === mb || null === Ab || !fb) return 0;
              const bb = Hb.getPositionView(fb);
              if (!bb) return 0;
              const Lb = Math.abs(bb[2] - mb),
                Qb = Math.abs(bb[2] - Ab),
                Yb = Math.min(Lb, Qb);
              return Math.max(0, 1 - Yb / Fb)
            }(),
            kb = bb / 1e3;
          Gb += (Yb + .6 * Vb - Gb) * Math.min(1, 2 * kb), null === (Lb = wb) || void 0 === Lb || Lb.setRelativeVolume(Gb)
        }
        return {
          onCreate: bb => {
            Hb = bb
          },
          onReceivedMessageFromServer: (bb, Lb) => {
            var Qb;
            "ballState" === bb ? (fb = null !== (Qb = Lb.eId) && void 0 !== Qb ? Qb : null, fb || Tb()) : "frozen" === bb ? rb = Lb.frozen : "pitchInfo" === bb && (mb = Lb.goalZRed, Ab = Lb.goalZBlue, Fb = Math.abs(Ab - mb) / 2)
          },
          pF: bb => {
            kb(bb)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);