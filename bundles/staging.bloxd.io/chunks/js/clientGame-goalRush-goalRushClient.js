export const id = 22;
export const ids = [22];
export const modules = {
  66568: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Yk
    });
    const rk = .4,
      Yk = function(kk, Rk, jk, Yk) {
        let Qk, {
            localPlayerId: wk
          } = Yk,
          Tk = !1,
          ck = null,
          yk = null,
          Uk = null,
          Ak = 1,
          Ck = null,
          Ek = 0,
          Gk = 0;

        function Lk() {
          if (Ck) {
            const kk = Ck;
            kk.fade(kk.getVolume(), 0, 500), setTimeout((() => {
              kk.stop()
            }), 500), Ck = null
          }
          Gk = 0
        }

        function Dk(kk) {
          var Rk;
          if (!ck || Tk || null === yk) return void(Ck && Lk());
          const jk = Date.now();
          if (!Ck || jk - Ek > 54e3) {
            if (Ck) {
              const kk = Ck;
              kk.fade(kk.getVolume(), 0, 2e3), setTimeout((() => {
                kk.stop()
              }), 2e3)
            }
            Ck = Qk.playSound(wk, "crowdAmbience", rk, 1), Ek = jk, Gk = rk
          }
          const Yk = function() {
              if (null === yk || null === Uk || !ck) return 0;
              const kk = Qk.getPositionView(ck);
              if (!kk) return 0;
              const Rk = Math.abs(kk[2] - yk),
                jk = Math.abs(kk[2] - Uk),
                rk = Math.min(Rk, jk);
              return Math.max(0, 1 - rk / Ak)
            }(),
            Dk = kk / 1e3;
          Gk += (rk + .6 * Yk - Gk) * Math.min(1, 2 * Dk), null === (Rk = Ck) || void 0 === Rk || Rk.setRelativeVolume(Gk)
        }
        return {
          onCreate: kk => {
            Qk = kk
          },
          onReceivedMessageFromServer: (kk, Rk) => {
            var jk;
            "ballState" === kk ? (ck = null !== (jk = Rk.eId) && void 0 !== jk ? jk : null, ck || Lk()) : "frozen" === kk ? Tk = Rk.frozen : "pitchInfo" === kk && (yk = Rk.goalZRed, Uk = Rk.goalZBlue, Ak = Math.abs(Uk - yk) / 2)
          },
          vA: kk => {
            Dk(kk)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);