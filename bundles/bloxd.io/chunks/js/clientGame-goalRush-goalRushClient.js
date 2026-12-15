export const id = 22;
export const ids = [22];
export const modules = {
  66687: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => sD
    });
    const kD = .4,
      sD = function(DD, JD, FD, sD) {
        let UD, {
            localPlayerId: xD
          } = sD,
          dD = !1,
          uD = null,
          pD = null,
          zD = null,
          jD = 1,
          tD = null,
          eD = 0,
          yD = 0;

        function hD() {
          if (tD) {
            const DD = tD;
            DD.fade(DD.getVolume(), 0, 500), setTimeout((() => {
              DD.stop()
            }), 500), tD = null
          }
          yD = 0
        }

        function rD(DD) {
          var JD;
          if (!uD || dD || null === pD) return void(tD && hD());
          const FD = Date.now();
          if (!tD || FD - eD > 54e3) {
            if (tD) {
              const DD = tD;
              DD.fade(DD.getVolume(), 0, 2e3), setTimeout((() => {
                DD.stop()
              }), 2e3)
            }
            tD = UD.playSound(xD, "crowdAmbience", kD, 1), eD = FD, yD = kD
          }
          const sD = function() {
              if (null === pD || null === zD || !uD) return 0;
              const DD = UD.getPositionView(uD);
              if (!DD) return 0;
              const JD = Math.abs(DD[2] - pD),
                FD = Math.abs(DD[2] - zD),
                kD = Math.min(JD, FD);
              return Math.max(0, 1 - kD / jD)
            }(),
            rD = DD / 1e3;
          yD += (kD + .6 * sD - yD) * Math.min(1, 2 * rD), null === (JD = tD) || void 0 === JD || JD.setRelativeVolume(yD)
        }
        return {
          onCreate: DD => {
            UD = DD
          },
          onReceivedMessageFromServer: (DD, JD) => {
            var FD;
            "ballState" === DD ? (uD = null !== (FD = JD.eId) && void 0 !== FD ? FD : null, uD || hD()) : "frozen" === DD ? dD = JD.frozen : "pitchInfo" === DD && (pD = JD.goalZRed, zD = JD.goalZBlue, jD = Math.abs(zD - pD) / 2)
          },
          Yj: DD => {
            rD(DD)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);