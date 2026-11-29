export const id = 19;
export const ids = [19];
export const modules = {
  41133: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => aX
    });
    const fX = .4,
      aX = function(XX, RX, CX, aX) {
        let nX, {
            localPlayerId: AX
          } = aX,
          oX = !1,
          iX = null,
          LX = null,
          cX = null,
          dX = 1,
          hX = null,
          PX = 0,
          GX = 0;

        function NX() {
          if (hX) {
            const XX = hX;
            XX.fade(XX.getVolume(), 0, 500), setTimeout((() => {
              XX.stop()
            }), 500), hX = null
          }
          GX = 0
        }

        function eX(XX) {
          var RX;
          if (!iX || oX || null === LX) return void(hX && NX());
          const CX = Date.now();
          if (!hX || CX - PX > 54e3) {
            if (hX) {
              const XX = hX;
              XX.fade(XX.getVolume(), 0, 2e3), setTimeout((() => {
                XX.stop()
              }), 2e3)
            }
            hX = nX.playSound(AX, "crowdAmbience", fX, 1), PX = CX, GX = fX
          }
          const aX = function() {
              if (null === LX || null === cX || !iX) return 0;
              const XX = nX.getPositionView(iX);
              if (!XX) return 0;
              const RX = Math.abs(XX[2] - LX),
                CX = Math.abs(XX[2] - cX),
                fX = Math.min(RX, CX);
              return Math.max(0, 1 - fX / dX)
            }(),
            eX = XX / 1e3;
          GX += (fX + .6 * aX - GX) * Math.min(1, 2 * eX), null === (RX = hX) || void 0 === RX || RX.setRelativeVolume(GX)
        }
        return {
          onCreate: XX => {
            nX = XX
          },
          onReceivedMessageFromServer: (XX, RX) => {
            var CX;
            "ballState" === XX ? (iX = null !== (CX = RX.eId) && void 0 !== CX ? CX : null, iX || NX()) : "frozen" === XX ? oX = RX.frozen : "pitchInfo" === XX && (LX = RX.goalZRed, cX = RX.goalZBlue, dX = Math.abs(cX - LX) / 2)
          },
          Id: XX => {
            eX(XX)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);