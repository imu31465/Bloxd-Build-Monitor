export const id = 22;
export const ids = [22];
export const modules = {
  66265: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => qe
    });
    const Me = .4,
      qe = function(ee, Pe, Ne, qe) {
        let ye, {
            localPlayerId: Ye
          } = qe,
          te = !1,
          le = null,
          se = null,
          Qe = null,
          xe = 1,
          Re = null,
          Le = 0,
          me = 0;

        function he() {
          if (Re) {
            const ee = Re;
            ee.fade(ee.getVolume(), 0, 500), setTimeout((() => {
              ee.stop()
            }), 500), Re = null
          }
          me = 0
        }

        function ue(ee) {
          var Pe;
          if (!le || te || null === se) return void(Re && he());
          const Ne = Date.now();
          if (!Re || Ne - Le > 54e3) {
            if (Re) {
              const ee = Re;
              ee.fade(ee.getVolume(), 0, 2e3), setTimeout((() => {
                ee.stop()
              }), 2e3)
            }
            Re = ye.playSound(Ye, "crowdAmbience", Me, 1), Le = Ne, me = Me
          }
          const qe = function() {
              if (null === se || null === Qe || !le) return 0;
              const ee = ye.getPositionView(le);
              if (!ee) return 0;
              const Pe = Math.abs(ee[2] - se),
                Ne = Math.abs(ee[2] - Qe),
                Me = Math.min(Pe, Ne);
              return Math.max(0, 1 - Me / xe)
            }(),
            ue = ee / 1e3;
          me += (Me + .6 * qe - me) * Math.min(1, 2 * ue), null === (Pe = Re) || void 0 === Pe || Pe.setRelativeVolume(me)
        }
        return {
          onCreate: ee => {
            ye = ee
          },
          onReceivedMessageFromServer: (ee, Pe) => {
            var Ne;
            "ballState" === ee ? (le = null !== (Ne = Pe.eId) && void 0 !== Ne ? Ne : null, le || he()) : "frozen" === ee ? te = Pe.frozen : "pitchInfo" === ee && (se = Pe.goalZRed, Qe = Pe.goalZBlue, xe = Math.abs(Qe - se) / 2)
          },
          tR: ee => {
            ue(ee)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);