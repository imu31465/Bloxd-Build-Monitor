export const id = 20;
export const ids = [20];
export const modules = {
  42131: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => fe
    });
    const Be = .4,
      fe = function(ee, Me, Pe, fe) {
        let Ee, {
            localPlayerId: Ne
          } = fe,
          Qe = !1,
          Fe = null,
          ge = null,
          Ue = null,
          Ke = 1,
          ke = null,
          ie = 0,
          de = 0;

        function me() {
          if (ke) {
            const ee = ke;
            ee.fade(ee.getVolume(), 0, 500), setTimeout((() => {
              ee.stop()
            }), 500), ke = null
          }
          de = 0
        }

        function Oe(ee) {
          var Me;
          if (!Fe || Qe || null === ge) return void(ke && me());
          const Pe = Date.now();
          if (!ke || Pe - ie > 54e3) {
            if (ke) {
              const ee = ke;
              ee.fade(ee.getVolume(), 0, 2e3), setTimeout((() => {
                ee.stop()
              }), 2e3)
            }
            ke = Ee.playSound(Ne, "crowdAmbience", Be, 1), ie = Pe, de = Be
          }
          const fe = function() {
              if (null === ge || null === Ue || !Fe) return 0;
              const ee = Ee.getPositionView(Fe);
              if (!ee) return 0;
              const Me = Math.abs(ee[2] - ge),
                Pe = Math.abs(ee[2] - Ue),
                Be = Math.min(Me, Pe);
              return Math.max(0, 1 - Be / Ke)
            }(),
            Oe = ee / 1e3;
          de += (Be + .6 * fe - de) * Math.min(1, 2 * Oe), null === (Me = ke) || void 0 === Me || Me.setRelativeVolume(de)
        }
        return {
          onCreate: ee => {
            Ee = ee
          },
          onReceivedMessageFromServer: (ee, Me) => {
            var Pe;
            "ballState" === ee ? (Fe = null !== (Pe = Me.eId) && void 0 !== Pe ? Pe : null, Fe || me()) : "frozen" === ee ? Qe = Me.frozen : "pitchInfo" === ee && (ge = Me.goalZRed, Ue = Me.goalZBlue, Ke = Math.abs(Ue - ge) / 2)
          },
          IK: ee => {
            Oe(ee)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);