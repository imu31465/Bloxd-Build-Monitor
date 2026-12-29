export const id = 268;
export const ids = [268];
export const modules = {
  66987: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      closeLobbyPromoPopup: () => nk,
      openLobbyPromoPopup: () => pk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(2114),
      wk = Ck(4639),
      ik = Ck(3495),
      Gk = Ck(2043),
      Vk = Ck(5522),
      Yk = Ck(1510),
      dk = Ck(1874),
      uk = Ck(1917),
      Kk = Ck(4702),
      Qk = Ck(2007),
      Jk = Ck(1414),
      Pk = Ck(5603),
      xk = Ck(3402),
      ck = Ck(14332),
      Ak = Ck(3398),
      yk = Ck(5601),
      Uk = Ck(1402);
    let Rk = null;

    function lk(kk) {
      var ek, Ck;
      let {
        pack: Xk,
        close: dk
      } = kk;
      const {
        t: Rk
      } = (0, Yk.D)(), {
        userContext: lk
      } = (0, Jk.b)(), pk = Tk.c[Xk], nk = null !== (ek = null === (Ck = (0, wk.j)((0, wk.d)(Xk))) || void 0 === Ck ? void 0 : Ck.price) && void 0 !== ek ? ek : null, fk = (0, ik.A)(Xk, lk.getOwnedCosmeticPacks()), Zk = (0, xk.j)(Xk);
      return (0, Uk.jsxs)("div", {
        className: Sk()("LobbyPromo", `LobbyPromo-${pk.tier}`),
        children: [(0, Uk.jsx)(Qk.h, {
          className: "LobbyPromoExit",
          onClick: dk
        }), (0, Uk.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, Uk.jsx)("div", {
            className: "LobbyPromoGlow"
          }), Zk && (0, Uk.jsx)("img", {
            className: "LobbyPromoFigure",
            src: Zk,
            alt: pk.displayName,
            draggable: !1
          })]
        }), (0, Uk.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, Uk.jsx)(yk.b, {
            tier: pk.tier,
            className: "LobbyPromoTier"
          }), (0, Uk.jsx)("h2", {
            className: "LobbyPromoName",
            children: pk.displayName
          }), (0, Uk.jsx)(Pk.f, {
            pack: Xk,
            className: "LobbyPromoPerks",
            withAura: !0
          }), fk ? (0, Uk.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, Uk.jsx)(uk.c, {
              name: "check"
            }), " ", Rk("general:owned")]
          }) : null !== nk && (0, Uk.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, Uk.jsxs)(Qk.i, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, Gk.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: Xk
                }), (0, ck.c)(dk, {
                  productId: (0, wk.d)(Xk),
                  logIn: (kk, ek) => {
                    (0, Ak.t)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: Xk,
                      highlight: Xk
                    }), (0, Vk.e)(kk, ek)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${Xk}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, Uk.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [Rk("general:buy"), " \xb7"]
              }), (0, Uk.jsx)(Kk.e, {
                amount: nk
              })]
            })
          })]
        })]
      })
    }

    function pk(kk) {
      if (null !== Rk) return;
      (0, Gk.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: kk
      });
      const ek = dk.NotificationProvider.showCustomPopup({
        body: ek => (0, Uk.jsx)(lk, {
          pack: kk,
          close: ek
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      Rk = ek, ek.getResult().finally((() => {
        Rk === ek && (Rk = null)
      }))
    }

    function nk() {
      var kk;
      null === (kk = Rk) || void 0 === kk || kk.tearDownNotification()
    }
  },
  14332: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk
    });
    var Xk = Ck(2043),
      Sk = Ck(1627),
      Tk = Ck(1874),
      wk = Ck(5246),
      ik = Ck(5321),
      Gk = Ck(5515);
    let Vk = !1;

    function Yk(kk, ek) {
      Vk ? kk() : ((0, Sk.o)(ek.pointerKey), kk(), async function(kk) {
        let {
          productId: ek,
          logIn: Ck,
          source: Yk,
          doneValue: dk,
          pointerKey: uk,
          failedPointerKey: Kk,
          onRefused: Qk
        } = kk;
        Vk = !0;
        try {
          const kk = await (0, ik.i)(ek, null, Ck, Yk);
          if (!kk) return;
          const Sk = await wk.premiumCurrencyWalletStore.purchase(ek, null, kk, Yk);
          if (null !== Sk) return null === Qk || void 0 === Qk || Qk(Sk), void Tk.NotificationProvider.showAlertPopup({
            title: Sk,
            confirmText: "general:ok",
            unlockPointerKey: Kk
          });
          (0, Xk.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: dk
          }), (0, Gk.d)(ek)
        } finally {
          Vk = !1, (0, Sk.n)(uk)
        }
      }(ek))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);