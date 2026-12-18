export const id = 263;
export const ids = [263];
export const modules = {
  66615: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      closeLobbyPromoPopup: () => Ke,
      openLobbyPromoPopup: () => je
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(2077),
      Ye = Ne(4157),
      te = Ne(3300),
      le = Ne(1993),
      se = Ne(4866),
      Qe = Ne(1535),
      xe = Ne(1834),
      Re = Ne(1874),
      Le = Ne(4217),
      me = Ne(1974),
      he = Ne(1458),
      ue = Ne(4982),
      He = Ne(3237),
      Xe = Ne(13363),
      de = Ne(3235),
      Ve = Ne(4976),
      Fe = Ne(1411);
    let Se = null;

    function Ze(ee) {
      var Pe, Ne;
      let {
        pack: Me,
        close: xe
      } = ee;
      const {
        t: Se
      } = (0, Qe.D)(), {
        userContext: Ze
      } = (0, he.d)(), je = ye.d[Me], Ke = null !== (Pe = null === (Ne = (0, Ye.j)((0, Ye.d)(Me))) || void 0 === Ne ? void 0 : Ne.price) && void 0 !== Pe ? Pe : null, ze = (0, te.x)(Me, Ze.getOwnedCosmeticPacks()), We = (0, He.k)(Me);
      return (0, Fe.jsxs)("div", {
        className: qe()("LobbyPromo", `LobbyPromo-${je.tier}`),
        children: [(0, Fe.jsx)(me.l, {
          className: "LobbyPromoExit",
          onClick: xe
        }), (0, Fe.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, Fe.jsx)("div", {
            className: "LobbyPromoGlow"
          }), We && (0, Fe.jsx)("img", {
            className: "LobbyPromoFigure",
            src: We,
            alt: je.displayName,
            draggable: !1
          })]
        }), (0, Fe.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, Fe.jsx)(Ve.c, {
            tier: je.tier,
            className: "LobbyPromoTier"
          }), (0, Fe.jsx)("h2", {
            className: "LobbyPromoName",
            children: je.displayName
          }), (0, Fe.jsx)(ue.e, {
            pack: Me,
            className: "LobbyPromoPerks",
            withAura: !0
          }), ze ? (0, Fe.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, Fe.jsx)(Re.b, {
              name: "check"
            }), " ", Se("general:owned")]
          }) : null !== Ke && (0, Fe.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, Fe.jsxs)(me.m, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, le.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: Me
                }), (0, Xe.c)(xe, {
                  productId: (0, Ye.d)(Me),
                  logIn: (ee, Pe) => {
                    (0, de.o)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: Me,
                      highlight: Me
                    }), (0, se.g)(ee, Pe)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${Me}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, Fe.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [Se("general:buy"), " \xb7"]
              }), (0, Fe.jsx)(Le.d, {
                amount: Ke
              })]
            })
          })]
        })]
      })
    }

    function je(ee) {
      if (null !== Se) return;
      (0, le.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: ee
      });
      const Pe = xe.NotificationProvider.showCustomPopup({
        body: Pe => (0, Fe.jsx)(Ze, {
          pack: ee,
          close: Pe
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      Se = Pe, Pe.getResult().finally((() => {
        Se === Pe && (Se = null)
      }))
    }

    function Ke() {
      var ee;
      null === (ee = Se) || void 0 === ee || ee.tearDownNotification()
    }
  },
  13363: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe
    });
    var Me = Ne(1993),
      qe = Ne(1663),
      ye = Ne(1834),
      Ye = Ne(4620),
      te = Ne(4706),
      le = Ne(4864);
    let se = !1;

    function Qe(ee, Pe) {
      se ? ee() : ((0, qe.A)(Pe.pointerKey), ee(), async function(ee) {
        let {
          productId: Pe,
          logIn: Ne,
          source: Qe,
          doneValue: xe,
          pointerKey: Re,
          failedPointerKey: Le,
          onRefused: me
        } = ee;
        se = !0;
        try {
          const ee = await (0, te.g)(Pe, null, Ne, Qe);
          if (!ee) return;
          const qe = await Ye.premiumCurrencyWalletStore.purchase(Pe, null, ee, Qe);
          if (null !== qe) return null === me || void 0 === me || me(qe), void ye.NotificationProvider.showAlertPopup({
            title: qe,
            confirmText: "general:ok",
            unlockPointerKey: Le
          });
          (0, Me.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: xe
          }), (0, le.d)(Pe)
        } finally {
          se = !1, (0, qe.w)(Re)
        }
      }(Pe))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);