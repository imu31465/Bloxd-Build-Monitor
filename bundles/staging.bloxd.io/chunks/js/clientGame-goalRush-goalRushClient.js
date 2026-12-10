export const id = 21;
export const ids = [21];
export const modules = {
  43892: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => ON
    });
    const tN = .4,
      ON = function(NN, nN, eN, ON) {
        let VN, {
            localPlayerId: uN
          } = ON,
          KN = !1,
          HN = null,
          FN = null,
          fN = null,
          rN = 1,
          dN = null,
          LN = 0,
          BN = 0;

        function jN() {
          if (dN) {
            const NN = dN;
            NN.fade(NN.getVolume(), 0, 500), setTimeout((() => {
              NN.stop()
            }), 500), dN = null
          }
          BN = 0
        }

        function TN(NN) {
          var nN;
          if (!HN || KN || null === FN) return void(dN && jN());
          const eN = Date.now();
          if (!dN || eN - LN > 54e3) {
            if (dN) {
              const NN = dN;
              NN.fade(NN.getVolume(), 0, 2e3), setTimeout((() => {
                NN.stop()
              }), 2e3)
            }
            dN = VN.playSound(uN, "crowdAmbience", tN, 1), LN = eN, BN = tN
          }
          const ON = function() {
              if (null === FN || null === fN || !HN) return 0;
              const NN = VN.getPositionView(HN);
              if (!NN) return 0;
              const nN = Math.abs(NN[2] - FN),
                eN = Math.abs(NN[2] - fN),
                tN = Math.min(nN, eN);
              return Math.max(0, 1 - tN / rN)
            }(),
            TN = NN / 1e3;
          BN += (tN + .6 * ON - BN) * Math.min(1, 2 * TN), null === (nN = dN) || void 0 === nN || nN.setRelativeVolume(BN)
        }
        return {
          onCreate: NN => {
            VN = NN
          },
          onReceivedMessageFromServer: (NN, nN) => {
            var eN;
            "ballState" === NN ? (HN = null !== (eN = nN.eId) && void 0 !== eN ? eN : null, HN || jN()) : "frozen" === NN ? KN = nN.frozen : "pitchInfo" === NN && (FN = nN.goalZRed, fN = nN.goalZBlue, rN = Math.abs(fN - FN) / 2)
          },
          kr: NN => {
            TN(NN)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);