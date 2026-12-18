export const id = 261;
export const ids = [261, 262];
export const modules = {
  13354: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      openRankBenefitPopup: () => ne
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(722),
      te = Ne(2086),
      le = Ne(4157),
      se = Ne(4697),
      Qe = Ne(1993),
      xe = Ne(2742),
      Re = Ne(4866),
      Le = Ne(1535),
      me = Ne(1834),
      he = Ne(1838),
      ue = Ne(4217),
      He = Ne(1974),
      Xe = Ne(1458),
      de = Ne(5274),
      Ve = Ne(5206),
      Fe = Ne(2734),
      Se = Ne(2842),
      Ze = Ne(3988),
      je = Ne(4857),
      Ke = Ne(13363),
      ze = Ne(13368),
      We = Ne(2676),
      ke = Ne(5609);
    let De = null;
    var Je = Ne(1411);
    let ve = null;
    const pe = 4;

    function Ae(ee) {
      var Pe, Ne;
      let {
        popup: Me,
        placement: Qe,
        closePopup: me
      } = ee;
      const {
        t: ze
      } = (0, Le.D)(), {
        userContext: We
      } = (0, Xe.d)(), ke = (0, Fe.e)(), De = We.getPlayerRanks().includes(Ye.g.rank), ve = (0, ye.useRef)(De), [Ae, ne] = (0, ye.useState)(xe.subscriptionsSold), Ue = ke && (0, xe.subscriptionsSold)() && Ae, we = null !== (Pe = Me.noteKey) && void 0 !== Pe ? Pe : ke ? function(ee) {
        return "homes" !== ee.benefit ? null : "rankBenefit:homeLockedTitle" === ee.titleKey ? "rankBenefit:homeLockedHint" : ee.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Me) : null, Ee = ke && (0, te.g)(Ye.g.id, Date.now()), Te = (0, Ve.f)(Ee && Ue), oe = (0, Ve.e)(ke), ge = function(ee, Pe) {
        return null === Pe ? `rankBenefitPopup:${ee}` : `rankBenefitPopup:${ee}:${Pe}`
      }(Me.benefit, Qe), Ge = ke ? Ue || !Ee ? "cancel" : "content" : "confirm";

      function re() {
        const ee = le.m.id;
        (0, Ke.c)(me, {
          productId: ee,
          logIn: (ee, Pe) => {
            (0, Ze.q)(Me.benefit, ge), (0, Re.g)(ee, Pe)
          },
          source: ge,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: Pe => {
            Pe === se.f.rankTierNotSold && (0, je.b)(ee)
          }
        })
      }
      return (0, ye.useEffect)((() => {
        De && !ve.current && me(), ve.current = De
      }), [De, me]), (0, Je.jsxs)(he.m, {
        className: "RankBenefitPopup",
        title: Me.titleKey,
        subtitle: ke ? Me.textKey : null !== (Ne = Me.textKeyNoPurchase) && void 0 !== Ne ? Ne : Me.textKey,
        textOpts: {
          title: Me.params,
          subtitle: Me.params
        },
        confirm: ke ? void 0 : {
          text: "general:ok",
          onClick: me
        },
        padStartsOn: Ge,
        cancel: ke ? {
          text: "rankBenefit:notNow",
          onClick: me
        } : void 0,
        footer: ke && (0, Je.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            me(), (0, Ze.q)(Me.benefit, ge)
          },
          children: ze("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Je.jsx)(Se.b, {
          className: "RankBenefitPopupLogo"
        }), Me.details && (0, Je.jsx)("ul", {
          className: qe()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Me.details.length > pe
          }),
          children: Me.details.map((ee => (0, Je.jsx)("li", {
            children: ee
          }, ee)))
        }), we && (0, Je.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: ze(we, Me.params)
        }), ke && (0, Je.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Je.jsx)(de.c, {
            onOfferedChange: ne,
            gold: !0,
            source: ge,
            inPopup: !0,
            lapsed: Me.lapsed,
            prefetch: !0
          }), Te && (0, Je.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Je.jsx)(Ve.b, {
              days: le.m.product.days,
              price: le.m.price,
              onClick: re
            })
          }), Ee && !Te && (0, Je.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Je.jsxs)(He.i, {
              className: qe()({
                GemSalientB: oe
              }),
              padDefaultFocus: "content" === Ge,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: re,
              children: [(0, Je.jsx)("span", {
                className: "StoreCtaLabel",
                children: ze("store:buyDays", {
                  days: le.m.product.days
                })
              }), (0, Je.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Je.jsx)(ue.d, {
                  amount: le.m.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function ne(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ne = function(ee, Pe, Ne) {
        return null !== Pe || ee.onlyWhereSold && !Ne() ? void 0 !== ee.limitLine && Pe !== ee.benefit ? {
          kind: "line",
          line: ee.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ee, ve, Fe.c);
      if ("open" !== Ne.kind) return void("line" === Ne.kind && function(ee) {
        var Pe;
        ke.d.addMessage({
          content: [ee]
        });
        const Ne = null !== (Pe = We.b.get("middleTextLower")) && void 0 !== Pe ? Pe : "";
        let Me = Ne;
        null !== De && (clearTimeout(De.timer), Ne === De.line && (Me = De.replaced)), We.b.apply({
          middleTextLower: ee
        });
        const qe = setTimeout((() => {
          De = null, We.b.get("middleTextLower") === ee && We.b.apply({
            middleTextLower: Me
          })
        }), ze.f);
        De = {
          line: ee,
          replaced: Me,
          timer: qe
        }
      }(Ne.line));
      ve = ee.benefit, (0, Qe.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ee.benefit
      });
      me.NotificationProvider.showCustomPopup({
        body: Ne => (0, Je.jsx)(Ae, {
          popup: ee,
          placement: Pe,
          closePopup: Ne
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        ve = null
      }))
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
  },
  13368: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      f: () => Ye,
      h: () => Me
    });
    const Me = "Plugin|RankBenefits|Popup",
      qe = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      ye = 32,
      Ye = 4e3,
      te = 200;

    function le(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const {
        benefit: Pe,
        titleKey: Ne,
        textKey: Me,
        params: Ye,
        lapsed: le,
        textKeyNoPurchase: se,
        details: Qe,
        noteKey: xe,
        onlyWhereSold: Re,
        limitLine: Le
      } = ee;
      if (me = Pe, !qe.includes(me) || "string" !== typeof Ne || "string" !== typeof Me || "boolean" !== typeof le) return null;
      var me;
      const he = {};
      if ("object" === typeof Ye && null !== Ye)
        for (const [qe, ye] of Object.entries(Ye)) "string" !== typeof ye && "number" !== typeof ye || (he[qe] = ye);
      const ue = Array.isArray(Qe) ? Qe.filter((ee => "string" === typeof ee)).slice(0, ye) : [];
      return {
        benefit: Pe,
        titleKey: Ne,
        textKey: Me,
        params: he,
        lapsed: le,
        ..."string" === typeof se ? {
          textKeyNoPurchase: se
        } : {},
        ...ue.length > 0 ? {
          details: ue
        } : {},
        ..."string" === typeof xe ? {
          noteKey: xe
        } : {},
        ...!0 === Re ? {
          onlyWhereSold: Re
        } : {},
        ..."string" === typeof Le && "" !== Le ? {
          limitLine: Le.slice(0, te)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);