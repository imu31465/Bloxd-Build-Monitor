export const id = 220;
export const ids = [220, 221];
export const modules = {
  11268: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      openRankBenefitPopup: () => BU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(55),
      pU = FU(3728),
      nU = FU(4929),
      NU = FU(692),
      dU = FU(1908),
      AU = FU(1833),
      oU = FU(2497),
      WU = FU(5009),
      KU = FU(1565),
      xU = FU(1424),
      LU = FU(1667),
      eU = FU(4157),
      bU = FU(1670),
      qU = FU(4887),
      CU = FU(3826),
      vU = FU(1796),
      iU = FU(1342),
      sU = FU(11276),
      GU = FU(2489),
      PU = FU(2557),
      hU = FU(3452),
      EU = FU(5050),
      yU = FU(5053),
      cU = FU(11301),
      zU = FU(2430),
      JU = FU(4369);
    let SU = null;
    var ZU = FU(1548);
    let jU = null;
    const QU = 4,
      rU = "rankBenefitBuy";
    let IU = !1;

    function kU(UU) {
      var uU, FU;
      let {
        popup: tU,
        closePopup: cU
      } = UU;
      const {
        t: zU
      } = (0, xU.C)(), {
        userContext: JU
      } = (0, iU.b)(), SU = (0, GU.e)(), jU = JU.getPlayerRanks().includes(NU.f.rank), kU = (0, gU.useRef)(jU), [BU, MU] = (0, gU.useState)(oU.subscriptionsSold), XU = SU && (0, oU.subscriptionsSold)() && BU, RU = null !== (uU = tU.noteKey) && void 0 !== uU ? uU : SU ? function(UU) {
        return "homes" !== UU.benefit ? null : "rankBenefit:homeLockedTitle" === UU.titleKey ? "rankBenefit:homeLockedHint" : UU.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(tU) : null, fU = SU && (0, dU.f)(NU.f.id, Date.now()), lU = `rankBenefitPopup:${tU.benefit}`, OU = SU ? XU || !fU ? "cancel" : "content" : "confirm";
      return (0, gU.useEffect)((() => {
        jU && !kU.current && cU(), kU.current = jU
      }), [jU, cU]), (0, ZU.jsxs)(bU.j, {
        className: "RankBenefitPopup",
        title: tU.titleKey,
        subtitle: SU ? tU.textKey : null !== (FU = tU.textKeyNoPurchase) && void 0 !== FU ? FU : tU.textKey,
        textOpts: {
          title: tU.params,
          subtitle: tU.params
        },
        confirm: SU ? void 0 : {
          text: "general:ok",
          onClick: cU
        },
        padStartsOn: OU,
        cancel: SU ? {
          text: "rankBenefit:notNow",
          onClick: cU
        } : void 0,
        footer: SU && (0, ZU.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            cU(), (0, hU.s)(tU.benefit, "rankBenefitPopup")
          },
          children: zU("rankBenefit:seeAllBenefits")
        }),
        children: [(0, ZU.jsx)(PU.b, {
          className: "RankBenefitPopupLogo"
        }), tU.details && (0, ZU.jsx)("ul", {
          className: aU()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: tU.details.length > QU
          }),
          children: tU.details.map((UU => (0, ZU.jsx)("li", {
            children: UU
          }, UU)))
        }), RU && (0, ZU.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: zU(RU, tU.params)
        }), SU && (0, ZU.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, ZU.jsx)(sU.d, {
            onOfferedChange: MU,
            labelKey: tU.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0,
            source: lU
          }), fU && (0, ZU.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, ZU.jsxs)(vU.j, {
              padDefaultFocus: "content" === OU,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: function() {
                IU ? cU() : ((0, KU.y)(rU), cU(), async function(UU, uU) {
                  IU = !0;
                  try {
                    const FU = pU.i.id,
                      tU = await (0, qU.c)(FU, null, UU, uU);
                    if (!tU) return;
                    const aU = await eU.premiumCurrencyWalletStore.purchase(FU, null, tU, uU);
                    if (null !== aU) return aU === nU.c.rankTierNotSold && (0, EU.b)(FU), void LU.NotificationProvider.showAlertPopup({
                      title: aU,
                      confirmText: "general:ok",
                      unlockPointerKey: "rankBenefitBuyFailed"
                    });
                    (0, AU.reportAnalyticsClick)({
                      id: "store.purchase_done",
                      value: "self:superRank"
                    }), (0, yU.c)(FU)
                  } finally {
                    IU = !1, (0, KU.w)(rU)
                  }
                }(((UU, uU) => {
                  (0, hU.s)(tU.benefit, "rankBenefitPopup"), (0, WU.c)(UU, uU)
                }), lU))
              },
              children: [(0, ZU.jsx)("span", {
                className: "StoreCtaLabel",
                children: zU("store:buyDays", {
                  days: pU.i.product.days
                })
              }), (0, ZU.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, ZU.jsx)(CU.d, {
                  amount: pU.i.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function BU(UU) {
      const uU = function(UU, uU, FU) {
        return null !== uU || UU.onlyWhereSold && !FU() ? void 0 !== UU.limitLine && uU !== UU.benefit ? {
          kind: "line",
          line: UU.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(UU, jU, GU.c);
      if ("open" !== uU.kind) return void("line" === uU.kind && function(UU) {
        var uU;
        JU.b.addMessage({
          content: [UU]
        });
        const FU = null !== (uU = zU.d.get("middleTextLower")) && void 0 !== uU ? uU : "";
        let tU = FU;
        null !== SU && (clearTimeout(SU.timer), FU === SU.line && (tU = SU.replaced)), zU.d.apply({
          middleTextLower: UU
        });
        const aU = setTimeout((() => {
          SU = null, zU.d.get("middleTextLower") === UU && zU.d.apply({
            middleTextLower: tU
          })
        }), cU.g);
        SU = {
          line: UU,
          replaced: tU,
          timer: aU
        }
      }(uU.line));
      jU = UU.benefit, (0, AU.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: UU.benefit
      });
      LU.NotificationProvider.showCustomPopup({
        body: uU => (0, ZU.jsx)(kU, {
          popup: UU,
          closePopup: uU
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        jU = null
      }))
    }
  },
  11301: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU,
      g: () => pU,
      k: () => tU
    });
    const tU = "Plugin|RankBenefits|Popup",
      aU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      gU = 32,
      pU = 4e3,
      nU = 200;

    function NU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        benefit: uU,
        titleKey: FU,
        textKey: tU,
        params: pU,
        lapsed: NU,
        textKeyNoPurchase: dU,
        details: AU,
        noteKey: oU,
        onlyWhereSold: WU,
        limitLine: KU
      } = UU;
      if (xU = uU, !aU.includes(xU) || "string" !== typeof FU || "string" !== typeof tU || "boolean" !== typeof NU) return null;
      var xU;
      const LU = {};
      if ("object" === typeof pU && null !== pU)
        for (const [aU, gU] of Object.entries(pU)) "string" !== typeof gU && "number" !== typeof gU || (LU[aU] = gU);
      const eU = Array.isArray(AU) ? AU.filter((UU => "string" === typeof UU)).slice(0, gU) : [];
      return {
        benefit: uU,
        titleKey: FU,
        textKey: tU,
        params: LU,
        lapsed: NU,
        ..."string" === typeof dU ? {
          textKeyNoPurchase: dU
        } : {},
        ...eU.length > 0 ? {
          details: eU
        } : {},
        ..."string" === typeof oU ? {
          noteKey: oU
        } : {},
        ...!0 === WU ? {
          onlyWhereSold: WU
        } : {},
        ..."string" === typeof KU && "" !== KU ? {
          limitLine: KU.slice(0, nU)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);