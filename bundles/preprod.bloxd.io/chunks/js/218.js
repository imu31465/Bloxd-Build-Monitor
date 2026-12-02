export const id = 218;
export const ids = [218, 219];
export const modules = {
  11082: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      openRankBenefitPopup: () => gU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(68),
      VU = yU(3633),
      kU = yU(4769),
      MU = yU(703),
      ZU = yU(1916),
      nU = yU(1833),
      TU = yU(2466),
      hU = yU(4853),
      PU = yU(1560),
      pU = yU(1440),
      mU = yU(1687),
      CU = yU(4044),
      wU = yU(1691),
      KU = yU(4721),
      FU = yU(3711),
      eU = yU(1799),
      lU = yU(1369),
      sU = yU(11089),
      rU = yU(2460),
      aU = yU(2510),
      OU = yU(3388),
      JU = yU(4890),
      GU = yU(4895),
      YU = yU(11112),
      QU = yU(2367),
      AU = yU(4242);
    let HU = null;
    var bU = yU(1548);
    let xU = null;
    const NU = 4,
      zU = "rankBenefitBuy";
    let vU = !1;

    function tU(UU) {
      var oU, yU;
      let {
        popup: qU,
        closePopup: YU
      } = UU;
      const {
        t: QU
      } = (0, pU.J)(), {
        userContext: AU
      } = (0, lU.c)(), HU = (0, rU.d)(), xU = AU.getPlayerRanks().includes(MU.g.rank), tU = (0, DU.useRef)(xU), [gU, LU] = (0, DU.useState)(TU.subscriptionsSold), IU = HU && (0, TU.subscriptionsSold)() && gU, BU = null !== (oU = qU.noteKey) && void 0 !== oU ? oU : HU ? function(UU) {
        return "homes" !== UU.benefit ? null : "rankBenefit:homeLockedTitle" === UU.titleKey ? "rankBenefit:homeLockedHint" : UU.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(qU) : null, jU = HU && (0, ZU.j)(MU.g.id, Date.now()), SU = `rankBenefitPopup:${qU.benefit}`, dU = HU ? IU || !jU ? "cancel" : "content" : "confirm";
      return (0, DU.useEffect)((() => {
        xU && !tU.current && YU(), tU.current = xU
      }), [xU, YU]), (0, bU.jsxs)(wU.g, {
        className: "RankBenefitPopup",
        title: qU.titleKey,
        subtitle: HU ? qU.textKey : null !== (yU = qU.textKeyNoPurchase) && void 0 !== yU ? yU : qU.textKey,
        textOpts: {
          title: qU.params,
          subtitle: qU.params
        },
        confirm: HU ? void 0 : {
          text: "general:ok",
          onClick: YU
        },
        padStartsOn: dU,
        cancel: HU ? {
          text: "rankBenefit:notNow",
          onClick: YU
        } : void 0,
        footer: HU && (0, bU.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            YU(), (0, OU.y)(qU.benefit, "rankBenefitPopup")
          },
          children: QU("rankBenefit:seeAllBenefits")
        }),
        children: [(0, bU.jsx)(aU.c, {
          className: "RankBenefitPopupLogo"
        }), qU.details && (0, bU.jsx)("ul", {
          className: RU()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: qU.details.length > NU
          }),
          children: qU.details.map((UU => (0, bU.jsx)("li", {
            children: UU
          }, UU)))
        }), BU && (0, bU.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: QU(BU, qU.params)
        }), HU && (0, bU.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, bU.jsx)(sU.c, {
            onOfferedChange: LU,
            labelKey: qU.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0,
            source: SU
          }), jU && (0, bU.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, bU.jsxs)(eU.g, {
              padDefaultFocus: "content" === dU,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: function() {
                vU ? YU() : ((0, PU.r)(zU), YU(), async function(UU, oU) {
                  vU = !0;
                  try {
                    const yU = VU.l.id,
                      qU = await (0, KU.b)(yU, null, UU, oU);
                    if (!qU) return;
                    const RU = await CU.i.purchase(yU, null, qU, oU);
                    if (null !== RU) return RU === kU.d.rankTierNotSold && (0, JU.b)(yU), void mU.NotificationProvider.showAlertPopup({
                      title: RU,
                      confirmText: "general:ok",
                      unlockPointerKey: "rankBenefitBuyFailed"
                    });
                    (0, nU.reportAnalyticsClick)({
                      id: "store.purchase_done",
                      value: "self:superRank"
                    }), (0, GU.e)(yU)
                  } finally {
                    vU = !1, (0, PU.o)(zU)
                  }
                }(((UU, oU) => {
                  (0, OU.y)(qU.benefit, "rankBenefitPopup"), (0, hU.i)(UU, oU)
                }), SU))
              },
              children: [(0, bU.jsx)("span", {
                className: "StoreCtaLabel",
                children: QU("store:buyDays", {
                  days: VU.l.product.days
                })
              }), (0, bU.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, bU.jsx)(FU.c, {
                  amount: VU.l.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function gU(UU) {
      const oU = function(UU, oU, yU) {
        return null !== oU || UU.onlyWhereSold && !yU() ? void 0 !== UU.limitLine && oU !== UU.benefit ? {
          kind: "line",
          line: UU.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(UU, xU, rU.b);
      if ("open" !== oU.kind) return void("line" === oU.kind && function(UU) {
        var oU;
        AU.b.addMessage({
          content: [UU]
        });
        const yU = null !== (oU = QU.d.get("middleTextLower")) && void 0 !== oU ? oU : "";
        let qU = yU;
        null !== HU && (clearTimeout(HU.timer), yU === HU.line && (qU = HU.replaced)), QU.d.apply({
          middleTextLower: UU
        });
        const RU = setTimeout((() => {
          HU = null, QU.d.get("middleTextLower") === UU && QU.d.apply({
            middleTextLower: qU
          })
        }), YU.e);
        HU = {
          line: UU,
          replaced: qU,
          timer: RU
        }
      }(oU.line));
      xU = UU.benefit;
      mU.NotificationProvider.showCustomPopup({
        body: oU => (0, bU.jsx)(tU, {
          popup: UU,
          closePopup: oU
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        xU = null
      }))
    }
  },
  11112: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => MU,
      e: () => VU,
      g: () => qU
    });
    const qU = "Plugin|RankBenefits|Popup",
      RU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      DU = 32,
      VU = 4e3,
      kU = 200;

    function MU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        benefit: oU,
        titleKey: yU,
        textKey: qU,
        params: VU,
        lapsed: MU,
        textKeyNoPurchase: ZU,
        details: nU,
        noteKey: TU,
        onlyWhereSold: hU,
        limitLine: PU
      } = UU;
      if (pU = oU, !RU.includes(pU) || "string" !== typeof yU || "string" !== typeof qU || "boolean" !== typeof MU) return null;
      var pU;
      const mU = {};
      if ("object" === typeof VU && null !== VU)
        for (const [RU, DU] of Object.entries(VU)) "string" !== typeof DU && "number" !== typeof DU || (mU[RU] = DU);
      const CU = Array.isArray(nU) ? nU.filter((UU => "string" === typeof UU)).slice(0, DU) : [];
      return {
        benefit: oU,
        titleKey: yU,
        textKey: qU,
        params: mU,
        lapsed: MU,
        ..."string" === typeof ZU ? {
          textKeyNoPurchase: ZU
        } : {},
        ...CU.length > 0 ? {
          details: CU
        } : {},
        ..."string" === typeof TU ? {
          noteKey: TU
        } : {},
        ...!0 === hU ? {
          onlyWhereSold: hU
        } : {},
        ..."string" === typeof PU && "" !== PU ? {
          limitLine: PU.slice(0, kU)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);