export const id = 22;
export const ids = [22];
export const modules = {
  66648: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Dw
    });
    const Fw = .4,
      Dw = function(ww, Pw, Uw, Dw) {
        let uw, {
            localPlayerId: jw
          } = Dw,
          pw = !1,
          ow = null,
          Lw = null,
          Kw = null,
          tw = 1,
          ew = null,
          Qw = 0,
          hw = 0;

        function Ew() {
          if (ew) {
            const ww = ew;
            ww.fade(ww.getVolume(), 0, 500), setTimeout((() => {
              ww.stop()
            }), 500), ew = null
          }
          hw = 0
        }

        function Zw(ww) {
          var Pw;
          if (!ow || pw || null === Lw) return void(ew && Ew());
          const Uw = Date.now();
          if (!ew || Uw - Qw > 54e3) {
            if (ew) {
              const ww = ew;
              ww.fade(ww.getVolume(), 0, 2e3), setTimeout((() => {
                ww.stop()
              }), 2e3)
            }
            ew = uw.playSound(jw, "crowdAmbience", Fw, 1), Qw = Uw, hw = Fw
          }
          const Dw = function() {
              if (null === Lw || null === Kw || !ow) return 0;
              const ww = uw.getPositionView(ow);
              if (!ww) return 0;
              const Pw = Math.abs(ww[2] - Lw),
                Uw = Math.abs(ww[2] - Kw),
                Fw = Math.min(Pw, Uw);
              return Math.max(0, 1 - Fw / tw)
            }(),
            Zw = ww / 1e3;
          hw += (Fw + .6 * Dw - hw) * Math.min(1, 2 * Zw), null === (Pw = ew) || void 0 === Pw || Pw.setRelativeVolume(hw)
        }
        return {
          onCreate: ww => {
            uw = ww
          },
          onReceivedMessageFromServer: (ww, Pw) => {
            var Uw;
            "ballState" === ww ? (ow = null !== (Uw = Pw.eId) && void 0 !== Uw ? Uw : null, ow || Ew()) : "frozen" === ww ? pw = Pw.frozen : "pitchInfo" === ww && (Lw = Pw.goalZRed, Kw = Pw.goalZBlue, tw = Math.abs(Kw - Lw) / 2)
          },
          yt: ww => {
            Zw(ww)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);