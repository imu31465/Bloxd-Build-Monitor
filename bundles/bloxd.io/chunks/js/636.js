export const id = 636;
export const ids = [636];
export const modules = {
  55162: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      openRankBenefitPopup: () => be
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(59),
      Ne = Pe(638),
      Qe = Pe(1824),
      Fe = Pe(3419),
      ge = Pe(3168),
      Ue = Pe(1355),
      Ke = Pe(1605),
      ke = Pe(1612),
      ie = Pe(3491),
      de = Pe(1702),
      me = Pe(1272),
      Oe = Pe(36192),
      Re = Pe(36142),
      ue = Pe(2381),
      Ze = Pe(3186),
      Se = Pe(1456);
    let re = !1;
    const Ie = 4;

    function De(ee) {
      var Me, Pe;
      let {
        popup: Be,
        closePopup: Ke
      } = ee;
      const {
        t: re
      } = (0, Ue.A)(), {
        userContext: De
      } = (0, me.c)(), be = (0, Re.g)(), ve = De.getPlayerRanks().includes(Ne.f.rank), ne = (0, Ee.useRef)(ve), [Ae, ae] = (0, Ee.useState)(ge.subscriptionsSold), oe = be && (0, ge.subscriptionsSold)() && Ae, we = null !== (Me = Be.noteKey) && void 0 !== Me ? Me : be ? function(ee) {
        return "homes" !== ee.benefit ? null : "rankBenefit:homeLockedTitle" === ee.titleKey ? "rankBenefit:homeLockedHint" : ee.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Be) : null, Je = be && (0, Qe.k)(Ne.f.id, Date.now()), Xe = be ? oe || !Je ? "cancel" : "content" : "confirm";
      return (0, Ee.useEffect)((() => {
        ve && !ne.current && Ke(), ne.current = ve
      }), [ve, Ke]), (0, Se.jsxs)(ke.j, {
        className: "RankBenefitPopup",
        title: Be.titleKey,
        subtitle: be ? Be.textKey : null !== (Pe = Be.textKeyNoPurchase) && void 0 !== Pe ? Pe : Be.textKey,
        textOpts: {
          title: Be.params,
          subtitle: Be.params
        },
        confirm: be ? void 0 : {
          text: "general:ok",
          onClick: Ke
        },
        padStartsOn: Xe,
        cancel: be ? {
          text: "rankBenefit:notNow",
          onClick: Ke
        } : void 0,
        children: [(0, Se.jsx)(ue.c, {
          className: "RankBenefitPopupLogo"
        }), Be.details && (0, Se.jsx)("ul", {
          className: fe()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Be.details.length > Ie
          }),
          children: Be.details.map((ee => (0, Se.jsx)("li", {
            children: ee
          }, ee)))
        }), we && (0, Se.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: re(we, Be.params)
        }), be && (0, Se.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Se.jsx)(Oe.e, {
            onOfferedChange: ae,
            labelKey: Be.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0
          }), Je && (0, Se.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Se.jsxs)(de.y, {
              padDefaultFocus: "content" === Xe,
              touchPressOn: "pointerup",
              onClick: () => {
                Ke(), (0, Ze.q)(Be.benefit, "rankBenefitPopup")
              },
              children: [(0, Se.jsx)("span", {
                className: "StoreCtaLabel",
                children: re("store:buyDays", {
                  days: Fe.k.product.days
                })
              }), (0, Se.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Se.jsx)(ie.b, {
                  amount: Fe.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function be(ee) {
      if (re || ee.onlyWhereSold && !(0, Re.e)()) return;
      re = !0;
      Ke.NotificationProvider.showCustomPopup({
        body: Me => (0, Se.jsx)(De, {
          popup: ee,
          closePopup: Me
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        re = !1
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);