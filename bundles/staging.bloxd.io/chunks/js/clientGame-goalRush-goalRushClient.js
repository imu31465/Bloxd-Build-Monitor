export const id = 22;
export const ids = [22];
export const modules = {
  67157: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => rI
    });
    const pI = .4,
      rI = function(II, JI, iI, rI) {
        let mI, {
            localPlayerId: EI
          } = rI,
          gI = !1,
          wI = null,
          MI = null,
          uI = null,
          xI = 1,
          kI = null,
          eI = 0,
          PI = 0;

        function DI() {
          if (kI) {
            const II = kI;
            II.fade(II.getVolume(), 0, 500), setTimeout((() => {
              II.stop()
            }), 500), kI = null
          }
          PI = 0
        }

        function LI(II) {
          var JI;
          if (!wI || gI || null === MI) return void(kI && DI());
          const iI = Date.now();
          if (!kI || iI - eI > 54e3) {
            if (kI) {
              const II = kI;
              II.fade(II.getVolume(), 0, 2e3), setTimeout((() => {
                II.stop()
              }), 2e3)
            }
            kI = mI.playSound(EI, "crowdAmbience", pI, 1), eI = iI, PI = pI
          }
          const rI = function() {
              if (null === MI || null === uI || !wI) return 0;
              const II = mI.getPositionView(wI);
              if (!II) return 0;
              const JI = Math.abs(II[2] - MI),
                iI = Math.abs(II[2] - uI),
                pI = Math.min(JI, iI);
              return Math.max(0, 1 - pI / xI)
            }(),
            LI = II / 1e3;
          PI += (pI + .6 * rI - PI) * Math.min(1, 2 * LI), null === (JI = kI) || void 0 === JI || JI.setRelativeVolume(PI)
        }
        return {
          onCreate: II => {
            mI = II
          },
          onReceivedMessageFromServer: (II, JI) => {
            var iI;
            "ballState" === II ? (wI = null !== (iI = JI.eId) && void 0 !== iI ? iI : null, wI || DI()) : "frozen" === II ? gI = JI.frozen : "pitchInfo" === II && (MI = JI.goalZRed, uI = JI.goalZBlue, xI = Math.abs(uI - MI) / 2)
          },
          Tx: II => {
            LI(II)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);