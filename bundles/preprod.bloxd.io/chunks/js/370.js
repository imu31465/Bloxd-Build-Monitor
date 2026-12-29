export const id = 370;
export const ids = [370];
export const modules = {
  55736: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      handleLobbyPromoMessage: () => ck
    });
    var Xk = Ck(1788),
      Sk = Ck(43198),
      Tk = Ck(946),
      wk = Ck(2856),
      ik = Ck(2756),
      Gk = Ck(1753),
      Vk = Ck(1817),
      Yk = Ck(3527),
      dk = Ck(795);
    let uk = null;

    function Kk() {
      var kk;
      null === (kk = uk) || void 0 === kk || kk(), uk = null
    }
    const Qk = 6e5,
      Jk = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);

    function Pk(kk) {
      if (null === (0, Sk.m)(kk)) return;
      const ek = function() {
        Kk();
        let kk = !1,
          ek = null;
        const {
          websocketUrl: Ck,
          lobbyName: Xk
        } = ik.gameBridge.latest("connectedGame"), Sk = ik.gameBridge.subscribe("connectedGame", (kk => {
          kk.websocketUrl === Ck && kk.lobbyName === Xk || Tk()
        }));

        function Tk() {
          var Ck;
          kk = !0, null === (Ck = ek) || void 0 === Ck || Ck(), Sk()
        }
        return uk = Tk, () => {
          if (kk) return;
          (0, dk.m)("lobby_promo_v1"), (0, Yk.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const Ck = performance.now();
          ek = (0, Vk.r)((kk => {
            let {
              fps: ek,
              startMs: Xk
            } = kk;
            Xk >= Ck && (Tk(), (0, Yk.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", ek.toFixed(1)))
          }))
        }
      }();
      (0, Gk.C)(Xk.Z, {
        maxAgeMs: Qk
      }).catch((() => null)).then((kk => {
        if (null === kk) return;
        const Ck = (0, Tk.A)(),
          Xk = null !== Ck && Jk.has(Ck),
          Sk = kk && (0, wk.purchasesAllowed)() && !Xk;
        ik.gameBridge.send("setLobbyPromoShown", Sk && "display" === dk.c.lobby_promo_v1), Sk && ek()
      }))
    }
    let xk = !1;

    function ck(kk, ek) {
      kk === Sk.e ? Pk(ek) : kk === Sk.g ? function(kk) {
        const ek = (0, Sk.m)(kk);
        null !== ek && (xk = !0, Ck.e(268).then((() => Ck(66987))).then((kk => {
          let {
            openLobbyPromoPopup: Ck
          } = kk;
          Ck(ek.pack)
        })).catch((kk => {
          console.error("Lobby promo popup failed to load", kk)
        })))
      }(ek) : kk === Sk.d && (Kk(), xk && Ck.e(268).then((() => Ck(66987))).then((kk => {
        let {
          closeLobbyPromoPopup: ek
        } = kk;
        ek()
      })).catch((kk => {
        console.error("Lobby promo popup failed to load", kk)
      })))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);