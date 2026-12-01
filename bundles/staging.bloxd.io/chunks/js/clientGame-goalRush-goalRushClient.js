export const id = 20;
export const ids = [20];
export const modules = {
  41955: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => sr
    });
    const pr = .4,
      sr = function(rr, Lr, tr, sr) {
        let Kr, {
            localPlayerId: Cr
          } = sr,
          br = !1,
          kr = null,
          Sr = null,
          Rr = null,
          Nr = 1,
          yr = null,
          qr = 0,
          Br = 0;

        function ar() {
          if (yr) {
            const rr = yr;
            rr.fade(rr.getVolume(), 0, 500), setTimeout((() => {
              rr.stop()
            }), 500), yr = null
          }
          Br = 0
        }

        function er(rr) {
          var Lr;
          if (!kr || br || null === Sr) return void(yr && ar());
          const tr = Date.now();
          if (!yr || tr - qr > 54e3) {
            if (yr) {
              const rr = yr;
              rr.fade(rr.getVolume(), 0, 2e3), setTimeout((() => {
                rr.stop()
              }), 2e3)
            }
            yr = Kr.playSound(Cr, "crowdAmbience", pr, 1), qr = tr, Br = pr
          }
          const sr = function() {
              if (null === Sr || null === Rr || !kr) return 0;
              const rr = Kr.getPositionView(kr);
              if (!rr) return 0;
              const Lr = Math.abs(rr[2] - Sr),
                tr = Math.abs(rr[2] - Rr),
                pr = Math.min(Lr, tr);
              return Math.max(0, 1 - pr / Nr)
            }(),
            er = rr / 1e3;
          Br += (pr + .6 * sr - Br) * Math.min(1, 2 * er), null === (Lr = yr) || void 0 === Lr || Lr.setRelativeVolume(Br)
        }
        return {
          onCreate: rr => {
            Kr = rr
          },
          onReceivedMessageFromServer: (rr, Lr) => {
            var tr;
            "ballState" === rr ? (kr = null !== (tr = Lr.eId) && void 0 !== tr ? tr : null, kr || ar()) : "frozen" === rr ? br = Lr.frozen : "pitchInfo" === rr && (Sr = Lr.goalZRed, Rr = Lr.goalZBlue, Nr = Math.abs(Rr - Sr) / 2)
          },
          ON: rr => {
            er(rr)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);