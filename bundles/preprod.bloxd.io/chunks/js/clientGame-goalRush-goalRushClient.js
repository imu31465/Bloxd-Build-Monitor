export const id = 19;
export const ids = [19];
export const modules = {
  41639: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => aC
    });
    const oC = .4,
      aC = function(CC, DC, lC, aC) {
        let PC, {
            localPlayerId: AC
          } = aC,
          KC = !1,
          LC = null,
          vC = null,
          bC = null,
          cC = 1,
          hC = null,
          kC = 0,
          QC = 0;

        function rC() {
          if (hC) {
            const CC = hC;
            CC.fade(CC.getVolume(), 0, 500), setTimeout((() => {
              CC.stop()
            }), 500), hC = null
          }
          QC = 0
        }

        function yC(CC) {
          var DC;
          if (!LC || KC || null === vC) return void(hC && rC());
          const lC = Date.now();
          if (!hC || lC - kC > 54e3) {
            if (hC) {
              const CC = hC;
              CC.fade(CC.getVolume(), 0, 2e3), setTimeout((() => {
                CC.stop()
              }), 2e3)
            }
            hC = PC.playSound(AC, "crowdAmbience", oC, 1), kC = lC, QC = oC
          }
          const aC = function() {
              if (null === vC || null === bC || !LC) return 0;
              const CC = PC.getPositionView(LC);
              if (!CC) return 0;
              const DC = Math.abs(CC[2] - vC),
                lC = Math.abs(CC[2] - bC),
                oC = Math.min(DC, lC);
              return Math.max(0, 1 - oC / cC)
            }(),
            yC = CC / 1e3;
          QC += (oC + .6 * aC - QC) * Math.min(1, 2 * yC), null === (DC = hC) || void 0 === DC || DC.setRelativeVolume(QC)
        }
        return {
          onCreate: CC => {
            PC = CC
          },
          onReceivedMessageFromServer: (CC, DC) => {
            var lC;
            "ballState" === CC ? (LC = null !== (lC = DC.eId) && void 0 !== lC ? lC : null, LC || rC()) : "frozen" === CC ? KC = DC.frozen : "pitchInfo" === CC && (vC = DC.goalZRed, bC = DC.goalZBlue, cC = Math.abs(bC - vC) / 2)
          },
          jc: CC => {
            yC(CC)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);