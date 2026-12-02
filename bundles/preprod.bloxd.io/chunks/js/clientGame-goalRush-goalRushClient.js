export const id = 20;
export const ids = [20];
export const modules = {
  42500: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => pV
    });
    const tV = .4,
      pV = function(VV, XV, PV, pV) {
        let fV, {
            localPlayerId: IV
          } = pV,
          SV = !1,
          gV = null,
          jV = null,
          ZV = null,
          cV = 1,
          bV = null,
          kV = 0,
          LV = 0;

        function TV() {
          if (bV) {
            const VV = bV;
            VV.fade(VV.getVolume(), 0, 500), setTimeout((() => {
              VV.stop()
            }), 500), bV = null
          }
          LV = 0
        }

        function wV(VV) {
          var XV;
          if (!gV || SV || null === jV) return void(bV && TV());
          const PV = Date.now();
          if (!bV || PV - kV > 54e3) {
            if (bV) {
              const VV = bV;
              VV.fade(VV.getVolume(), 0, 2e3), setTimeout((() => {
                VV.stop()
              }), 2e3)
            }
            bV = fV.playSound(IV, "crowdAmbience", tV, 1), kV = PV, LV = tV
          }
          const pV = function() {
              if (null === jV || null === ZV || !gV) return 0;
              const VV = fV.getPositionView(gV);
              if (!VV) return 0;
              const XV = Math.abs(VV[2] - jV),
                PV = Math.abs(VV[2] - ZV),
                tV = Math.min(XV, PV);
              return Math.max(0, 1 - tV / cV)
            }(),
            wV = VV / 1e3;
          LV += (tV + .6 * pV - LV) * Math.min(1, 2 * wV), null === (XV = bV) || void 0 === XV || XV.setRelativeVolume(LV)
        }
        return {
          onCreate: VV => {
            fV = VV
          },
          onReceivedMessageFromServer: (VV, XV) => {
            var PV;
            "ballState" === VV ? (gV = null !== (PV = XV.eId) && void 0 !== PV ? PV : null, gV || TV()) : "frozen" === VV ? SV = XV.frozen : "pitchInfo" === VV && (jV = XV.goalZRed, ZV = XV.goalZBlue, cV = Math.abs(ZV - jV) / 2)
          },
          rc: VV => {
            wV(VV)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);