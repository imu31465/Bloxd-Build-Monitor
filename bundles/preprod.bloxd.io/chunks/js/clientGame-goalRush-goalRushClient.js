export const id = 21;
export const ids = [21];
export const modules = {
  66624: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Sk
    });
    const Xk = .4,
      Sk = function(kk, ek, Ck, Sk) {
        let Tk, {
            localPlayerId: wk
          } = Sk,
          ik = !1,
          Gk = null,
          Vk = null,
          Yk = null,
          dk = 1,
          uk = null,
          Kk = 0,
          Qk = 0;

        function Jk() {
          if (uk) {
            const kk = uk;
            kk.fade(kk.getVolume(), 0, 500), setTimeout((() => {
              kk.stop()
            }), 500), uk = null
          }
          Qk = 0
        }

        function Pk(kk) {
          var ek;
          if (!Gk || ik || null === Vk) return void(uk && Jk());
          const Ck = Date.now();
          if (!uk || Ck - Kk > 54e3) {
            if (uk) {
              const kk = uk;
              kk.fade(kk.getVolume(), 0, 2e3), setTimeout((() => {
                kk.stop()
              }), 2e3)
            }
            uk = Tk.playSound(wk, "crowdAmbience", Xk, 1), Kk = Ck, Qk = Xk
          }
          const Sk = function() {
              if (null === Vk || null === Yk || !Gk) return 0;
              const kk = Tk.getPositionView(Gk);
              if (!kk) return 0;
              const ek = Math.abs(kk[2] - Vk),
                Ck = Math.abs(kk[2] - Yk),
                Xk = Math.min(ek, Ck);
              return Math.max(0, 1 - Xk / dk)
            }(),
            Pk = kk / 1e3;
          Qk += (Xk + .6 * Sk - Qk) * Math.min(1, 2 * Pk), null === (ek = uk) || void 0 === ek || ek.setRelativeVolume(Qk)
        }
        return {
          onCreate: kk => {
            Tk = kk
          },
          onReceivedMessageFromServer: (kk, ek) => {
            var Ck;
            "ballState" === kk ? (Gk = null !== (Ck = ek.eId) && void 0 !== Ck ? Ck : null, Gk || Jk()) : "frozen" === kk ? ik = ek.frozen : "pitchInfo" === kk && (Vk = ek.goalZRed, Yk = ek.goalZBlue, dk = Math.abs(Yk - Vk) / 2)
          },
          pd: kk => {
            Pk(kk)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);