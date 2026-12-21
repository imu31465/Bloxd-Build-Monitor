export const id = 376;
export const ids = [376];
export const modules = {
  55665: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      handleLobbyPromoMessage: () => Uk
    });
    var rk = jk(1018),
      Yk = jk(42392),
      Qk = jk(2604),
      wk = jk(1760);
    const Tk = 6e5;

    function ck(kk) {
      null !== (0, Yk.n)(kk) && (0, wk.x)(rk.w, {
        maxAgeMs: Tk
      }).catch((() => null)).then((kk => {
        null !== kk && Qk.gameBridge.send("setLobbyPromoShown", kk)
      }))
    }
    let yk = !1;

    function Uk(kk, Rk) {
      kk === Yk.f ? ck(Rk) : kk === Yk.g ? function(kk) {
        const Rk = (0, Yk.n)(kk);
        null !== Rk && (yk = !0, jk.e(263).then((() => jk(66913))).then((kk => {
          let {
            openLobbyPromoPopup: jk
          } = kk;
          jk(Rk.pack)
        })).catch((kk => {
          console.error("Lobby promo popup failed to load", kk)
        })))
      }(Rk) : kk === Yk.c && yk && jk.e(263).then((() => jk(66913))).then((kk => {
        let {
          closeLobbyPromoPopup: Rk
        } = kk;
        Rk()
      })).catch((kk => {
        console.error("Lobby promo popup failed to load", kk)
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);