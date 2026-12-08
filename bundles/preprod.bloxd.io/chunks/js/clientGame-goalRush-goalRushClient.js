export const id = 21;
export const ids = [21];
export const modules = {
  43632: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => fP
    });
    const AP = .4,
      fP = function(PP, JP, RP, fP) {
        let sP, {
            localPlayerId: SP
          } = fP,
          GP = !1,
          lP = null,
          wP = null,
          IP = null,
          gP = 1,
          jP = null,
          vP = 0,
          yP = 0;

        function zP() {
          if (jP) {
            const PP = jP;
            PP.fade(PP.getVolume(), 0, 500), setTimeout((() => {
              PP.stop()
            }), 500), jP = null
          }
          yP = 0
        }

        function pP(PP) {
          var JP;
          if (!lP || GP || null === wP) return void(jP && zP());
          const RP = Date.now();
          if (!jP || RP - vP > 54e3) {
            if (jP) {
              const PP = jP;
              PP.fade(PP.getVolume(), 0, 2e3), setTimeout((() => {
                PP.stop()
              }), 2e3)
            }
            jP = sP.playSound(SP, "crowdAmbience", AP, 1), vP = RP, yP = AP
          }
          const fP = function() {
              if (null === wP || null === IP || !lP) return 0;
              const PP = sP.getPositionView(lP);
              if (!PP) return 0;
              const JP = Math.abs(PP[2] - wP),
                RP = Math.abs(PP[2] - IP),
                AP = Math.min(JP, RP);
              return Math.max(0, 1 - AP / gP)
            }(),
            pP = PP / 1e3;
          yP += (AP + .6 * fP - yP) * Math.min(1, 2 * pP), null === (JP = jP) || void 0 === JP || JP.setRelativeVolume(yP)
        }
        return {
          onCreate: PP => {
            sP = PP
          },
          onReceivedMessageFromServer: (PP, JP) => {
            var RP;
            "ballState" === PP ? (lP = null !== (RP = JP.eId) && void 0 !== RP ? RP : null, lP || zP()) : "frozen" === PP ? GP = JP.frozen : "pitchInfo" === PP && (wP = JP.goalZRed, IP = JP.goalZBlue, gP = Math.abs(IP - wP) / 2)
          },
          cg: PP => {
            pP(PP)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);