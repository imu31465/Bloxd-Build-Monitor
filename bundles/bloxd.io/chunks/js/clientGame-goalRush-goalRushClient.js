export const id = 21;
export const ids = [21];
export const modules = {
  43576: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Me
    });
    const le = .4,
      Me = function(ee, Qe, je, Me) {
        let ae, {
            localPlayerId: Re
          } = Me,
          ne = !1,
          Ye = null,
          re = null,
          oe = null,
          Ke = 1,
          ie = null,
          Ae = 0,
          we = 0;

        function fe() {
          if (ie) {
            const ee = ie;
            ee.fade(ee.getVolume(), 0, 500), setTimeout((() => {
              ee.stop()
            }), 500), ie = null
          }
          we = 0
        }

        function Ne(ee) {
          var Qe;
          if (!Ye || ne || null === re) return void(ie && fe());
          const je = Date.now();
          if (!ie || je - Ae > 54e3) {
            if (ie) {
              const ee = ie;
              ee.fade(ee.getVolume(), 0, 2e3), setTimeout((() => {
                ee.stop()
              }), 2e3)
            }
            ie = ae.playSound(Re, "crowdAmbience", le, 1), Ae = je, we = le
          }
          const Me = function() {
              if (null === re || null === oe || !Ye) return 0;
              const ee = ae.getPositionView(Ye);
              if (!ee) return 0;
              const Qe = Math.abs(ee[2] - re),
                je = Math.abs(ee[2] - oe),
                le = Math.min(Qe, je);
              return Math.max(0, 1 - le / Ke)
            }(),
            Ne = ee / 1e3;
          we += (le + .6 * Me - we) * Math.min(1, 2 * Ne), null === (Qe = ie) || void 0 === Qe || Qe.setRelativeVolume(we)
        }
        return {
          onCreate: ee => {
            ae = ee
          },
          onReceivedMessageFromServer: (ee, Qe) => {
            var je;
            "ballState" === ee ? (Ye = null !== (je = Qe.eId) && void 0 !== je ? je : null, Ye || fe()) : "frozen" === ee ? ne = Qe.frozen : "pitchInfo" === ee && (re = Qe.goalZRed, oe = Qe.goalZBlue, Ke = Math.abs(oe - re) / 2)
          },
          IK: ee => {
            Ne(ee)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);