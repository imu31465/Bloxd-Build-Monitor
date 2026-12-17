export const id = 22;
export const ids = [22];
export const modules = {
  66833: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => SO
    });
    const TO = .4,
      SO = function(OO, DO, MO, SO) {
        let HO, {
            localPlayerId: IO
          } = SO,
          uO = !1,
          kO = null,
          aO = null,
          QO = null,
          LO = 1,
          gO = null,
          zO = 0,
          EO = 0;

        function PO() {
          if (gO) {
            const OO = gO;
            OO.fade(OO.getVolume(), 0, 500), setTimeout((() => {
              OO.stop()
            }), 500), gO = null
          }
          EO = 0
        }

        function xO(OO) {
          var DO;
          if (!kO || uO || null === aO) return void(gO && PO());
          const MO = Date.now();
          if (!gO || MO - zO > 54e3) {
            if (gO) {
              const OO = gO;
              OO.fade(OO.getVolume(), 0, 2e3), setTimeout((() => {
                OO.stop()
              }), 2e3)
            }
            gO = HO.playSound(IO, "crowdAmbience", TO, 1), zO = MO, EO = TO
          }
          const SO = function() {
              if (null === aO || null === QO || !kO) return 0;
              const OO = HO.getPositionView(kO);
              if (!OO) return 0;
              const DO = Math.abs(OO[2] - aO),
                MO = Math.abs(OO[2] - QO),
                TO = Math.min(DO, MO);
              return Math.max(0, 1 - TO / LO)
            }(),
            xO = OO / 1e3;
          EO += (TO + .6 * SO - EO) * Math.min(1, 2 * xO), null === (DO = gO) || void 0 === DO || DO.setRelativeVolume(EO)
        }
        return {
          onCreate: OO => {
            HO = OO
          },
          onReceivedMessageFromServer: (OO, DO) => {
            var MO;
            "ballState" === OO ? (kO = null !== (MO = DO.eId) && void 0 !== MO ? MO : null, kO || PO()) : "frozen" === OO ? uO = DO.frozen : "pitchInfo" === OO && (aO = DO.goalZRed, QO = DO.goalZBlue, LO = Math.abs(QO - aO) / 2)
          },
          fL: OO => {
            xO(OO)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);