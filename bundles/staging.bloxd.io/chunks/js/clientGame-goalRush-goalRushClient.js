export const id = 19;
export const ids = [19];
export const modules = {
  41111: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => sJ
    });
    const eJ = .4,
      sJ = function(JJ, ZJ, cJ, sJ) {
        let nJ, {
            localPlayerId: WJ
          } = sJ,
          PJ = !1,
          xJ = null,
          FJ = null,
          iJ = null,
          hJ = 1,
          SJ = null,
          RJ = 0,
          CJ = 0;

        function tJ() {
          if (SJ) {
            const JJ = SJ;
            JJ.fade(JJ.getVolume(), 0, 500), setTimeout((() => {
              JJ.stop()
            }), 500), SJ = null
          }
          CJ = 0
        }

        function gJ(JJ) {
          var ZJ;
          if (!xJ || PJ || null === FJ) return void(SJ && tJ());
          const cJ = Date.now();
          if (!SJ || cJ - RJ > 54e3) {
            if (SJ) {
              const JJ = SJ;
              JJ.fade(JJ.getVolume(), 0, 2e3), setTimeout((() => {
                JJ.stop()
              }), 2e3)
            }
            SJ = nJ.playSound(WJ, "crowdAmbience", eJ, 1), RJ = cJ, CJ = eJ
          }
          const sJ = function() {
              if (null === FJ || null === iJ || !xJ) return 0;
              const JJ = nJ.getPositionView(xJ);
              if (!JJ) return 0;
              const ZJ = Math.abs(JJ[2] - FJ),
                cJ = Math.abs(JJ[2] - iJ),
                eJ = Math.min(ZJ, cJ);
              return Math.max(0, 1 - eJ / hJ)
            }(),
            gJ = JJ / 1e3;
          CJ += (eJ + .6 * sJ - CJ) * Math.min(1, 2 * gJ), null === (ZJ = SJ) || void 0 === ZJ || ZJ.setRelativeVolume(CJ)
        }
        return {
          onCreate: JJ => {
            nJ = JJ
          },
          onReceivedMessageFromServer: (JJ, ZJ) => {
            var cJ;
            "ballState" === JJ ? (xJ = null !== (cJ = ZJ.eId) && void 0 !== cJ ? cJ : null, xJ || tJ()) : "frozen" === JJ ? PJ = ZJ.frozen : "pitchInfo" === JJ && (FJ = ZJ.goalZRed, iJ = ZJ.goalZBlue, hJ = Math.abs(iJ - FJ) / 2)
          },
          rh: JJ => {
            gJ(JJ)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);