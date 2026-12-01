export const id = 20;
export const ids = [20];
export const modules = {
  41952: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => oF
    });
    const HF = .4,
      oF = function(FF, jF, pF, oF) {
        let vF, {
            localPlayerId: WF
          } = oF,
          tF = !1,
          KF = null,
          zF = null,
          CF = null,
          qF = 1,
          gF = null,
          iF = 0,
          lF = 0;

        function sF() {
          if (gF) {
            const FF = gF;
            FF.fade(FF.getVolume(), 0, 500), setTimeout((() => {
              FF.stop()
            }), 500), gF = null
          }
          lF = 0
        }

        function ZF(FF) {
          var jF;
          if (!KF || tF || null === zF) return void(gF && sF());
          const pF = Date.now();
          if (!gF || pF - iF > 54e3) {
            if (gF) {
              const FF = gF;
              FF.fade(FF.getVolume(), 0, 2e3), setTimeout((() => {
                FF.stop()
              }), 2e3)
            }
            gF = vF.playSound(WF, "crowdAmbience", HF, 1), iF = pF, lF = HF
          }
          const oF = function() {
              if (null === zF || null === CF || !KF) return 0;
              const FF = vF.getPositionView(KF);
              if (!FF) return 0;
              const jF = Math.abs(FF[2] - zF),
                pF = Math.abs(FF[2] - CF),
                HF = Math.min(jF, pF);
              return Math.max(0, 1 - HF / qF)
            }(),
            ZF = FF / 1e3;
          lF += (HF + .6 * oF - lF) * Math.min(1, 2 * ZF), null === (jF = gF) || void 0 === jF || jF.setRelativeVolume(lF)
        }
        return {
          onCreate: FF => {
            vF = FF
          },
          onReceivedMessageFromServer: (FF, jF) => {
            var pF;
            "ballState" === FF ? (KF = null !== (pF = jF.eId) && void 0 !== pF ? pF : null, KF || sF()) : "frozen" === FF ? tF = jF.frozen : "pitchInfo" === FF && (zF = jF.goalZRed, CF = jF.goalZBlue, qF = Math.abs(CF - zF) / 2)
          },
          Mq: FF => {
            ZF(FF)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);