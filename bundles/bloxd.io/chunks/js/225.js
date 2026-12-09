export const id = 225;
export const ids = [225, 226];
export const modules = {
  11625: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      openRankBenefitPopup: () => He
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(69),
      Re = je(3802),
      ne = je(4278),
      Ye = je(693),
      re = je(1905),
      oe = je(1815),
      Ke = je(2474),
      ie = je(4370),
      Ae = je(1521),
      we = je(1412),
      fe = je(1638),
      Ne = je(4205),
      Pe = je(1645),
      me = je(4287),
      pe = je(3838),
      ce = je(1768),
      ve = je(1333),
      Se = je(4696),
      he = je(4656),
      Ge = je(2471),
      Fe = je(2540),
      ge = je(3628),
      te = je(4360),
      Be = je(4364),
      ze = je(11634),
      Le = je(2407),
      Te = je(4882);
    let Ue = null;
    var qe = je(1515);
    let Je = null;
    const We = 4,
      Ce = "rankBenefitBuy";
    let ye = !1;

    function Ie(ee) {
      var Qe, je;
      let {
        popup: le,
        closePopup: ze
      } = ee;
      const {
        t: Le
      } = (0, we.F)(), {
        userContext: Te
      } = (0, ve.c)(), Ue = (0, Ge.c)(), Je = Te.getPlayerRanks().includes(Ye.d.rank), Ie = (0, ae.useRef)(Je), [He, se] = (0, ae.useState)(Ke.subscriptionsSold), be = Ue && (0, Ke.subscriptionsSold)() && He, de = null !== (Qe = le.noteKey) && void 0 !== Qe ? Qe : Ue ? function(ee) {
        return "homes" !== ee.benefit ? null : "rankBenefit:homeLockedTitle" === ee.titleKey ? "rankBenefit:homeLockedHint" : ee.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(le) : null, ke = Ue && (0, re.e)(Ye.d.id, Date.now()), Oe = `rankBenefitPopup:${le.benefit}`, Xe = Ue ? be || !ke ? "cancel" : "content" : "confirm";

      function xe() {
        ye ? ze() : ((0, Ae.p)(Ce), ze(), async function(ee, Qe) {
          ye = !0;
          try {
            const je = Re.k.id,
              le = await (0, me.m)(je, null, ee, Qe);
            if (!le) return;
            const Me = await Ne.premiumCurrencyWalletStore.purchase(je, null, le, Qe);
            if (null !== Me) return Me === ne.e.rankTierNotSold && (0, te.c)(je), void fe.NotificationProvider.showAlertPopup({
              title: Me,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, oe.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, Be.b)(je)
          } finally {
            ye = !1, (0, Ae.n)(Ce)
          }
        }(((ee, Qe) => {
          (0, ge.u)(le.benefit, "rankBenefitPopup"), (0, ie.f)(ee, Qe)
        }), Oe))
      }
      return (0, ae.useEffect)((() => {
        Je && !Ie.current && ze(), Ie.current = Je
      }), [Je, ze]), (0, qe.jsxs)(Pe.i, {
        className: "RankBenefitPopup",
        title: le.titleKey,
        subtitle: Ue ? le.textKey : null !== (je = le.textKeyNoPurchase) && void 0 !== je ? je : le.textKey,
        textOpts: {
          title: le.params,
          subtitle: le.params
        },
        confirm: Ue ? void 0 : {
          text: "general:ok",
          onClick: ze
        },
        padStartsOn: Xe,
        cancel: Ue ? {
          text: "rankBenefit:notNow",
          onClick: ze
        } : void 0,
        footer: Ue && (0, qe.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            ze(), (0, ge.u)(le.benefit, "rankBenefitPopup")
          },
          children: Le("rankBenefit:seeAllBenefits")
        }),
        children: [(0, qe.jsx)(Fe.c, {
          className: "RankBenefitPopupLogo"
        }), le.details && (0, qe.jsx)("ul", {
          className: Me()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: le.details.length > We
          }),
          children: le.details.map((ee => (0, qe.jsx)("li", {
            children: ee
          }, ee)))
        }), de && (0, qe.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Le(de, le.params)
        }), Ue && (0, qe.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, qe.jsx)(Se.c, {
            onOfferedChange: se,
            gold: !0,
            source: Oe
          }), ke && be && (0, qe.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, qe.jsx)(he.e, {
              days: Re.k.product.days,
              price: Re.k.price,
              onClick: xe
            })
          }), ke && !be && (0, qe.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, qe.jsxs)(ce.m, {
              padDefaultFocus: "content" === Xe,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: xe,
              children: [(0, qe.jsx)("span", {
                className: "StoreCtaLabel",
                children: Le("store:buyDays", {
                  days: Re.k.product.days
                })
              }), (0, qe.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, qe.jsx)(pe.e, {
                  amount: Re.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function He(ee) {
      const Qe = function(ee, Qe, je) {
        return null !== Qe || ee.onlyWhereSold && !je() ? void 0 !== ee.limitLine && Qe !== ee.benefit ? {
          kind: "line",
          line: ee.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ee, Je, Ge.b);
      if ("open" !== Qe.kind) return void("line" === Qe.kind && function(ee) {
        var Qe;
        Te.c.addMessage({
          content: [ee]
        });
        const je = null !== (Qe = Le.e.get("middleTextLower")) && void 0 !== Qe ? Qe : "";
        let le = je;
        null !== Ue && (clearTimeout(Ue.timer), je === Ue.line && (le = Ue.replaced)), Le.e.apply({
          middleTextLower: ee
        });
        const Me = setTimeout((() => {
          Ue = null, Le.e.get("middleTextLower") === ee && Le.e.apply({
            middleTextLower: le
          })
        }), ze.i);
        Ue = {
          line: ee,
          replaced: le,
          timer: Me
        }
      }(Qe.line));
      Je = ee.benefit, (0, oe.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ee.benefit
      });
      fe.NotificationProvider.showCustomPopup({
        body: Qe => (0, qe.jsx)(Ie, {
          popup: ee,
          closePopup: Qe
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Je = null
      }))
    }
  },
  11634: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye,
      i: () => Re,
      l: () => le
    });
    const le = "Plugin|RankBenefits|Popup",
      Me = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      ae = 32,
      Re = 4e3,
      ne = 200;

    function Ye(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const {
        benefit: Qe,
        titleKey: je,
        textKey: le,
        params: Re,
        lapsed: Ye,
        textKeyNoPurchase: re,
        details: oe,
        noteKey: Ke,
        onlyWhereSold: ie,
        limitLine: Ae
      } = ee;
      if (we = Qe, !Me.includes(we) || "string" !== typeof je || "string" !== typeof le || "boolean" !== typeof Ye) return null;
      var we;
      const fe = {};
      if ("object" === typeof Re && null !== Re)
        for (const [Me, ae] of Object.entries(Re)) "string" !== typeof ae && "number" !== typeof ae || (fe[Me] = ae);
      const Ne = Array.isArray(oe) ? oe.filter((ee => "string" === typeof ee)).slice(0, ae) : [];
      return {
        benefit: Qe,
        titleKey: je,
        textKey: le,
        params: fe,
        lapsed: Ye,
        ..."string" === typeof re ? {
          textKeyNoPurchase: re
        } : {},
        ...Ne.length > 0 ? {
          details: Ne
        } : {},
        ..."string" === typeof Ke ? {
          noteKey: Ke
        } : {},
        ...!0 === ie ? {
          onlyWhereSold: ie
        } : {},
        ..."string" === typeof Ae && "" !== Ae ? {
          limitLine: Ae.slice(0, ne)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);