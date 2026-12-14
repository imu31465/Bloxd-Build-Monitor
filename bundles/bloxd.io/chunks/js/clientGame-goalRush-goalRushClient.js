export const id = 22;
export const ids = [22];
export const modules = {
  65984: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => HY
    });
    const lY = .4,
      HY = function(YY, QY, bY, HY) {
        let vY, {
            localPlayerId: qY
          } = HY,
          BY = !1,
          VY = null,
          yY = null,
          pY = null,
          ZY = 1,
          fY = null,
          CY = 0,
          oY = 0;

        function FY() {
          if (fY) {
            const YY = fY;
            YY.fade(YY.getVolume(), 0, 500), setTimeout((() => {
              YY.stop()
            }), 500), fY = null
          }
          oY = 0
        }

        function xY(YY) {
          var QY;
          if (!VY || BY || null === yY) return void(fY && FY());
          const bY = Date.now();
          if (!fY || bY - CY > 54e3) {
            if (fY) {
              const YY = fY;
              YY.fade(YY.getVolume(), 0, 2e3), setTimeout((() => {
                YY.stop()
              }), 2e3)
            }
            fY = vY.playSound(qY, "crowdAmbience", lY, 1), CY = bY, oY = lY
          }
          const HY = function() {
              if (null === yY || null === pY || !VY) return 0;
              const YY = vY.getPositionView(VY);
              if (!YY) return 0;
              const QY = Math.abs(YY[2] - yY),
                bY = Math.abs(YY[2] - pY),
                lY = Math.min(QY, bY);
              return Math.max(0, 1 - lY / ZY)
            }(),
            xY = YY / 1e3;
          oY += (lY + .6 * HY - oY) * Math.min(1, 2 * xY), null === (QY = fY) || void 0 === QY || QY.setRelativeVolume(oY)
        }
        return {
          onCreate: YY => {
            vY = YY
          },
          onReceivedMessageFromServer: (YY, QY) => {
            var bY;
            "ballState" === YY ? (VY = null !== (bY = QY.eId) && void 0 !== bY ? bY : null, VY || FY()) : "frozen" === YY ? BY = QY.frozen : "pitchInfo" === YY && (yY = QY.goalZRed, pY = QY.goalZBlue, ZY = Math.abs(pY - yY) / 2)
          },
          AZ: YY => {
            xY(YY)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);