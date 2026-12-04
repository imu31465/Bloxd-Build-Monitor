export const id = 21;
export const ids = [21];
export const modules = {
  42572: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => sF
    });
    const KF = .4,
      sF = function(FF, cF, IF, sF) {
        let AF, {
            localPlayerId: uF
          } = sF,
          iF = !1,
          bF = null,
          oF = null,
          rF = null,
          GF = 1,
          kF = null,
          QF = 0,
          YF = 0;

        function zF() {
          if (kF) {
            const FF = kF;
            FF.fade(FF.getVolume(), 0, 500), setTimeout((() => {
              FF.stop()
            }), 500), kF = null
          }
          YF = 0
        }

        function BF(FF) {
          var cF;
          if (!bF || iF || null === oF) return void(kF && zF());
          const IF = Date.now();
          if (!kF || IF - QF > 54e3) {
            if (kF) {
              const FF = kF;
              FF.fade(FF.getVolume(), 0, 2e3), setTimeout((() => {
                FF.stop()
              }), 2e3)
            }
            kF = AF.playSound(uF, "crowdAmbience", KF, 1), QF = IF, YF = KF
          }
          const sF = function() {
              if (null === oF || null === rF || !bF) return 0;
              const FF = AF.getPositionView(bF);
              if (!FF) return 0;
              const cF = Math.abs(FF[2] - oF),
                IF = Math.abs(FF[2] - rF),
                KF = Math.min(cF, IF);
              return Math.max(0, 1 - KF / GF)
            }(),
            BF = FF / 1e3;
          YF += (KF + .6 * sF - YF) * Math.min(1, 2 * BF), null === (cF = kF) || void 0 === cF || cF.setRelativeVolume(YF)
        }
        return {
          onCreate: FF => {
            AF = FF
          },
          onReceivedMessageFromServer: (FF, cF) => {
            var IF;
            "ballState" === FF ? (bF = null !== (IF = cF.eId) && void 0 !== IF ? IF : null, bF || zF()) : "frozen" === FF ? iF = cF.frozen : "pitchInfo" === FF && (oF = cF.goalZRed, rF = cF.goalZBlue, GF = Math.abs(rF - oF) / 2)
          },
          mG: FF => {
            BF(FF)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);