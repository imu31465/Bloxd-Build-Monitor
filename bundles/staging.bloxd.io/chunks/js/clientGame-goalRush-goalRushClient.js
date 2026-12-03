export const id = 21;
export const ids = [21];
export const modules = {
  42951: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => aU
    });
    const tU = .4,
      aU = function(UU, uU, FU, aU) {
        let gU, {
            localPlayerId: pU
          } = aU,
          nU = !1,
          NU = null,
          dU = null,
          AU = null,
          oU = 1,
          WU = null,
          KU = 0,
          xU = 0;

        function LU() {
          if (WU) {
            const UU = WU;
            UU.fade(UU.getVolume(), 0, 500), setTimeout((() => {
              UU.stop()
            }), 500), WU = null
          }
          xU = 0
        }

        function eU(UU) {
          var uU;
          if (!NU || nU || null === dU) return void(WU && LU());
          const FU = Date.now();
          if (!WU || FU - KU > 54e3) {
            if (WU) {
              const UU = WU;
              UU.fade(UU.getVolume(), 0, 2e3), setTimeout((() => {
                UU.stop()
              }), 2e3)
            }
            WU = gU.playSound(pU, "crowdAmbience", tU, 1), KU = FU, xU = tU
          }
          const aU = function() {
              if (null === dU || null === AU || !NU) return 0;
              const UU = gU.getPositionView(NU);
              if (!UU) return 0;
              const uU = Math.abs(UU[2] - dU),
                FU = Math.abs(UU[2] - AU),
                tU = Math.min(uU, FU);
              return Math.max(0, 1 - tU / oU)
            }(),
            eU = UU / 1e3;
          xU += (tU + .6 * aU - xU) * Math.min(1, 2 * eU), null === (uU = WU) || void 0 === uU || uU.setRelativeVolume(xU)
        }
        return {
          onCreate: UU => {
            gU = UU
          },
          onReceivedMessageFromServer: (UU, uU) => {
            var FU;
            "ballState" === UU ? (NU = null !== (FU = uU.eId) && void 0 !== FU ? FU : null, NU || LU()) : "frozen" === UU ? nU = uU.frozen : "pitchInfo" === UU && (dU = uU.goalZRed, AU = uU.goalZBlue, oU = Math.abs(AU - dU) / 2)
          },
          Bo: UU => {
            eU(UU)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);