export const id = 22;
export const ids = [22];
export const modules = {
  64494: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => yT
    });
    const dT = .4,
      yT = function(TT, wT, NT, yT) {
        let rT, {
            localPlayerId: xT
          } = yT,
          YT = !1,
          GT = null,
          oT = null,
          VT = null,
          hT = 1,
          mT = null,
          WT = 0,
          BT = 0;

        function FT() {
          if (mT) {
            const TT = mT;
            TT.fade(TT.getVolume(), 0, 500), setTimeout((() => {
              TT.stop()
            }), 500), mT = null
          }
          BT = 0
        }

        function RT(TT) {
          var wT;
          if (!GT || YT || null === oT) return void(mT && FT());
          const NT = Date.now();
          if (!mT || NT - WT > 54e3) {
            if (mT) {
              const TT = mT;
              TT.fade(TT.getVolume(), 0, 2e3), setTimeout((() => {
                TT.stop()
              }), 2e3)
            }
            mT = rT.playSound(xT, "crowdAmbience", dT, 1), WT = NT, BT = dT
          }
          const yT = function() {
              if (null === oT || null === VT || !GT) return 0;
              const TT = rT.getPositionView(GT);
              if (!TT) return 0;
              const wT = Math.abs(TT[2] - oT),
                NT = Math.abs(TT[2] - VT),
                dT = Math.min(wT, NT);
              return Math.max(0, 1 - dT / hT)
            }(),
            RT = TT / 1e3;
          BT += (dT + .6 * yT - BT) * Math.min(1, 2 * RT), null === (wT = mT) || void 0 === wT || wT.setRelativeVolume(BT)
        }
        return {
          onCreate: TT => {
            rT = TT
          },
          onReceivedMessageFromServer: (TT, wT) => {
            var NT;
            "ballState" === TT ? (GT = null !== (NT = wT.eId) && void 0 !== NT ? NT : null, GT || FT()) : "frozen" === TT ? YT = wT.frozen : "pitchInfo" === TT && (oT = wT.goalZRed, VT = wT.goalZBlue, hT = Math.abs(VT - oT) / 2)
          },
          wm: TT => {
            RT(TT)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);