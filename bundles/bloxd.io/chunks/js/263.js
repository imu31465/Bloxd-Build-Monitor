export const id = 263;
export const ids = [263];
export const modules = {
  66913: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      closeLobbyPromoPopup: () => Kk,
      openLobbyPromoPopup: () => nk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(2080),
      wk = jk(4211),
      Tk = jk(3282),
      ck = jk(1995),
      yk = jk(4886),
      Uk = jk(1528),
      Ak = jk(1828),
      Ck = jk(1867),
      Ek = jk(4277),
      Gk = jk(1970),
      Lk = jk(1454),
      Dk = jk(4989),
      bk = jk(3228),
      Bk = jk(13255),
      Ik = jk(3224),
      dk = jk(4985),
      lk = jk(1413);
    let Sk = null;

    function qk(kk) {
      var Rk, jk;
      let {
        pack: rk,
        close: Ak
      } = kk;
      const {
        t: Sk
      } = (0, Uk.D)(), {
        userContext: qk
      } = (0, Lk.d)(), nk = Qk.c[rk], Kk = null !== (Rk = null === (jk = (0, wk.m)((0, wk.e)(rk))) || void 0 === jk ? void 0 : jk.price) && void 0 !== Rk ? Rk : null, ak = (0, Tk.y)(rk, qk.getOwnedCosmeticPacks()), pk = (0, bk.j)(rk);
      return (0, lk.jsxs)("div", {
        className: Yk()("LobbyPromo", `LobbyPromo-${nk.tier}`),
        children: [(0, lk.jsx)(Gk.f, {
          className: "LobbyPromoExit",
          onClick: Ak
        }), (0, lk.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, lk.jsx)("div", {
            className: "LobbyPromoGlow"
          }), pk && (0, lk.jsx)("img", {
            className: "LobbyPromoFigure",
            src: pk,
            alt: nk.displayName,
            draggable: !1
          })]
        }), (0, lk.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, lk.jsx)(dk.d, {
            tier: nk.tier,
            className: "LobbyPromoTier"
          }), (0, lk.jsx)("h2", {
            className: "LobbyPromoName",
            children: nk.displayName
          }), (0, lk.jsx)(Dk.e, {
            pack: rk,
            className: "LobbyPromoPerks",
            withAura: !0
          }), ak ? (0, lk.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, lk.jsx)(Ck.e, {
              name: "check"
            }), " ", Sk("general:owned")]
          }) : null !== Kk && (0, lk.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, lk.jsxs)(Gk.j, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, ck.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: rk
                }), (0, Bk.e)(Ak, {
                  productId: (0, wk.e)(rk),
                  logIn: (kk, Rk) => {
                    (0, Ik.u)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: rk,
                      highlight: rk
                    }), (0, yk.e)(kk, Rk)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${rk}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, lk.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [Sk("general:buy"), " \xb7"]
              }), (0, lk.jsx)(Ek.g, {
                amount: Kk
              })]
            })
          })]
        })]
      })
    }

    function nk(kk) {
      if (null !== Sk) return;
      (0, ck.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: kk
      });
      const Rk = Ak.NotificationProvider.showCustomPopup({
        body: Rk => (0, lk.jsx)(qk, {
          pack: kk,
          close: Rk
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      Sk = Rk, Rk.getResult().finally((() => {
        Sk === Rk && (Sk = null)
      }))
    }

    function Kk() {
      var kk;
      null === (kk = Sk) || void 0 === kk || kk.tearDownNotification()
    }
  },
  13255: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk
    });
    var rk = jk(1995),
      Yk = jk(1650),
      Qk = jk(1828),
      wk = jk(4655),
      Tk = jk(4721),
      ck = jk(4877);
    let yk = !1;

    function Uk(kk, Rk) {
      yk ? kk() : ((0, Yk.w)(Rk.pointerKey), kk(), async function(kk) {
        let {
          productId: Rk,
          logIn: jk,
          source: Uk,
          doneValue: Ak,
          pointerKey: Ck,
          failedPointerKey: Ek,
          onRefused: Gk
        } = kk;
        yk = !0;
        try {
          const kk = await (0, Tk.j)(Rk, null, jk, Uk);
          if (!kk) return;
          const Yk = await wk.premiumCurrencyWalletStore.purchase(Rk, null, kk, Uk);
          if (null !== Yk) return null === Gk || void 0 === Gk || Gk(Yk), void Qk.NotificationProvider.showAlertPopup({
            title: Yk,
            confirmText: "general:ok",
            unlockPointerKey: Ek
          });
          (0, rk.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: Ak
          }), (0, ck.d)(Rk)
        } finally {
          yk = !1, (0, Yk.t)(Ck)
        }
      }(Rk))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);