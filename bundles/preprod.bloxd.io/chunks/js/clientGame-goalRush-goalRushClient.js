export const id = 21;
export const ids = [21];
export const modules = {
  42790: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => QI
    });
    const WI = .4,
      QI = function(II, RI, sI, QI) {
        let TI, {
            localPlayerId: eI
          } = QI,
          gI = !1,
          MI = null,
          OI = null,
          lI = null,
          AI = 1,
          cI = null,
          zI = 0,
          JI = 0;

        function qI() {
          if (cI) {
            const II = cI;
            II.fade(II.getVolume(), 0, 500), setTimeout((() => {
              II.stop()
            }), 500), cI = null
          }
          JI = 0
        }

        function XI(II) {
          var RI;
          if (!MI || gI || null === OI) return void(cI && qI());
          const sI = Date.now();
          if (!cI || sI - zI > 54e3) {
            if (cI) {
              const II = cI;
              II.fade(II.getVolume(), 0, 2e3), setTimeout((() => {
                II.stop()
              }), 2e3)
            }
            cI = TI.playSound(eI, "crowdAmbience", WI, 1), zI = sI, JI = WI
          }
          const QI = function() {
              if (null === OI || null === lI || !MI) return 0;
              const II = TI.getPositionView(MI);
              if (!II) return 0;
              const RI = Math.abs(II[2] - OI),
                sI = Math.abs(II[2] - lI),
                WI = Math.min(RI, sI);
              return Math.max(0, 1 - WI / AI)
            }(),
            XI = II / 1e3;
          JI += (WI + .6 * QI - JI) * Math.min(1, 2 * XI), null === (RI = cI) || void 0 === RI || RI.setRelativeVolume(JI)
        }
        return {
          onCreate: II => {
            TI = II
          },
          onReceivedMessageFromServer: (II, RI) => {
            var sI;
            "ballState" === II ? (MI = null !== (sI = RI.eId) && void 0 !== sI ? sI : null, MI || qI()) : "frozen" === II ? gI = RI.frozen : "pitchInfo" === II && (OI = RI.goalZRed, lI = RI.goalZBlue, AI = Math.abs(lI - OI) / 2)
          },
          nA: II => {
            XI(II)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);