export const id = 21;
export const ids = [21];
export const modules = {
  43926: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Rt
    });
    const Lt = .4,
      Rt = function(tt, pt, ht, Rt) {
        let At, {
            localPlayerId: bt
          } = Rt,
          Ut = !1,
          Gt = null,
          et = null,
          kt = null,
          mt = 1,
          Tt = null,
          Ot = 0,
          rt = 0;

        function ft() {
          if (Tt) {
            const tt = Tt;
            tt.fade(tt.getVolume(), 0, 500), setTimeout((() => {
              tt.stop()
            }), 500), Tt = null
          }
          rt = 0
        }

        function Kt(tt) {
          var pt;
          if (!Gt || Ut || null === et) return void(Tt && ft());
          const ht = Date.now();
          if (!Tt || ht - Ot > 54e3) {
            if (Tt) {
              const tt = Tt;
              tt.fade(tt.getVolume(), 0, 2e3), setTimeout((() => {
                tt.stop()
              }), 2e3)
            }
            Tt = At.playSound(bt, "crowdAmbience", Lt, 1), Ot = ht, rt = Lt
          }
          const Rt = function() {
              if (null === et || null === kt || !Gt) return 0;
              const tt = At.getPositionView(Gt);
              if (!tt) return 0;
              const pt = Math.abs(tt[2] - et),
                ht = Math.abs(tt[2] - kt),
                Lt = Math.min(pt, ht);
              return Math.max(0, 1 - Lt / mt)
            }(),
            Kt = tt / 1e3;
          rt += (Lt + .6 * Rt - rt) * Math.min(1, 2 * Kt), null === (pt = Tt) || void 0 === pt || pt.setRelativeVolume(rt)
        }
        return {
          onCreate: tt => {
            At = tt
          },
          onReceivedMessageFromServer: (tt, pt) => {
            var ht;
            "ballState" === tt ? (Gt = null !== (ht = pt.eId) && void 0 !== ht ? ht : null, Gt || ft()) : "frozen" === tt ? Ut = pt.frozen : "pitchInfo" === tt && (et = pt.goalZRed, kt = pt.goalZBlue, mt = Math.abs(kt - et) / 2)
          },
          Pm: tt => {
            Kt(tt)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);