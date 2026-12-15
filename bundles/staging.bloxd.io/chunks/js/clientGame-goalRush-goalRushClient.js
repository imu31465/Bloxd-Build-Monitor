export const id = 22;
export const ids = [22];
export const modules = {
  65559: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => LO
    });
    const kO = .4,
      LO = function(OO, yO, EO, LO) {
        let zO, {
            localPlayerId: nO
          } = LO,
          dO = !1,
          BO = null,
          HO = null,
          QO = null,
          hO = 1,
          VO = null,
          tO = 0,
          gO = 0;

        function wO() {
          if (VO) {
            const OO = VO;
            OO.fade(OO.getVolume(), 0, 500), setTimeout((() => {
              OO.stop()
            }), 500), VO = null
          }
          gO = 0
        }

        function bO(OO) {
          var yO;
          if (!BO || dO || null === HO) return void(VO && wO());
          const EO = Date.now();
          if (!VO || EO - tO > 54e3) {
            if (VO) {
              const OO = VO;
              OO.fade(OO.getVolume(), 0, 2e3), setTimeout((() => {
                OO.stop()
              }), 2e3)
            }
            VO = zO.playSound(nO, "crowdAmbience", kO, 1), tO = EO, gO = kO
          }
          const LO = function() {
              if (null === HO || null === QO || !BO) return 0;
              const OO = zO.getPositionView(BO);
              if (!OO) return 0;
              const yO = Math.abs(OO[2] - HO),
                EO = Math.abs(OO[2] - QO),
                kO = Math.min(yO, EO);
              return Math.max(0, 1 - kO / hO)
            }(),
            bO = OO / 1e3;
          gO += (kO + .6 * LO - gO) * Math.min(1, 2 * bO), null === (yO = VO) || void 0 === yO || yO.setRelativeVolume(gO)
        }
        return {
          onCreate: OO => {
            zO = OO
          },
          onReceivedMessageFromServer: (OO, yO) => {
            var EO;
            "ballState" === OO ? (BO = null !== (EO = yO.eId) && void 0 !== EO ? EO : null, BO || wO()) : "frozen" === OO ? dO = yO.frozen : "pitchInfo" === OO && (HO = yO.goalZRed, QO = yO.goalZBlue, hO = Math.abs(QO - HO) / 2)
          },
          xh: OO => {
            bO(OO)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);