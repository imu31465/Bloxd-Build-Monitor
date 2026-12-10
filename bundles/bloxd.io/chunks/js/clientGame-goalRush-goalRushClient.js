export const id = 22;
export const ids = [22];
export const modules = {
  64533: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => ef
    });
    const bf = .4,
      ef = function(ff, tf, If, ef) {
        let Lf, {
            localPlayerId: nf
          } = ef,
          Ef = !1,
          af = null,
          df = null,
          sf = null,
          Df = 1,
          zf = null,
          uf = 0,
          Xf = 0;

        function of() {
          if (zf) {
            const ff = zf;
            ff.fade(ff.getVolume(), 0, 500), setTimeout((() => {
              ff.stop()
            }), 500), zf = null
          }
          Xf = 0
        }

        function Cf(ff) {
          var tf;
          if (!af || Ef || null === df) return void(zf && of());
          const If = Date.now();
          if (!zf || If - uf > 54e3) {
            if (zf) {
              const ff = zf;
              ff.fade(ff.getVolume(), 0, 2e3), setTimeout((() => {
                ff.stop()
              }), 2e3)
            }
            zf = Lf.playSound(nf, "crowdAmbience", bf, 1), uf = If, Xf = bf
          }
          const ef = function() {
              if (null === df || null === sf || !af) return 0;
              const ff = Lf.getPositionView(af);
              if (!ff) return 0;
              const tf = Math.abs(ff[2] - df),
                If = Math.abs(ff[2] - sf),
                bf = Math.min(tf, If);
              return Math.max(0, 1 - bf / Df)
            }(),
            Cf = ff / 1e3;
          Xf += (bf + .6 * ef - Xf) * Math.min(1, 2 * Cf), null === (tf = zf) || void 0 === tf || tf.setRelativeVolume(Xf)
        }
        return {
          onCreate: ff => {
            Lf = ff
          },
          onReceivedMessageFromServer: (ff, tf) => {
            var If;
            "ballState" === ff ? (af = null !== (If = tf.eId) && void 0 !== If ? If : null, af || of()) : "frozen" === ff ? Ef = tf.frozen : "pitchInfo" === ff && (df = tf.goalZRed, sf = tf.goalZBlue, Df = Math.abs(sf - df) / 2)
          },
          tD: ff => {
            Cf(ff)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);