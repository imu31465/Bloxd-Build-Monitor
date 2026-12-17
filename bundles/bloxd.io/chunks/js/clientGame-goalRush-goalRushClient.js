export const id = 22;
export const ids = [22];
export const modules = {
  66829: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => FU
    });
    const nU = .4,
      FU = function(UU, jU, eU, FU) {
        let OU, {
            localPlayerId: pU
          } = FU,
          KU = !1,
          TU = null,
          wU = null,
          qU = null,
          uU = 1,
          AU = null,
          lU = 0,
          JU = 0;

        function WU() {
          if (AU) {
            const UU = AU;
            UU.fade(UU.getVolume(), 0, 500), setTimeout((() => {
              UU.stop()
            }), 500), AU = null
          }
          JU = 0
        }

        function aU(UU) {
          var jU;
          if (!TU || KU || null === wU) return void(AU && WU());
          const eU = Date.now();
          if (!AU || eU - lU > 54e3) {
            if (AU) {
              const UU = AU;
              UU.fade(UU.getVolume(), 0, 2e3), setTimeout((() => {
                UU.stop()
              }), 2e3)
            }
            AU = OU.playSound(pU, "crowdAmbience", nU, 1), lU = eU, JU = nU
          }
          const FU = function() {
              if (null === wU || null === qU || !TU) return 0;
              const UU = OU.getPositionView(TU);
              if (!UU) return 0;
              const jU = Math.abs(UU[2] - wU),
                eU = Math.abs(UU[2] - qU),
                nU = Math.min(jU, eU);
              return Math.max(0, 1 - nU / uU)
            }(),
            aU = UU / 1e3;
          JU += (nU + .6 * FU - JU) * Math.min(1, 2 * aU), null === (jU = AU) || void 0 === jU || jU.setRelativeVolume(JU)
        }
        return {
          onCreate: UU => {
            OU = UU
          },
          onReceivedMessageFromServer: (UU, jU) => {
            var eU;
            "ballState" === UU ? (TU = null !== (eU = jU.eId) && void 0 !== eU ? eU : null, TU || WU()) : "frozen" === UU ? KU = jU.frozen : "pitchInfo" === UU && (wU = jU.goalZRed, qU = jU.goalZBlue, uU = Math.abs(qU - wU) / 2)
          },
          yu: UU => {
            aU(UU)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);