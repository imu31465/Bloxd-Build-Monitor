export const id = 220;
export const ids = [220, 221];
export const modules = {
  11247: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      openRankBenefitPopup: () => HF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(83),
      uF = IF(3633),
      iF = IF(4763),
      bF = IF(709),
      oF = IF(1829),
      rF = IF(1745),
      GF = IF(2387),
      kF = IF(4826),
      QF = IF(1496),
      YF = IF(1393),
      zF = IF(1590),
      BF = IF(4029),
      JF = IF(1598),
      SF = IF(4718),
      VF = IF(3722),
      tF = IF(1714),
      RF = IF(1316),
      pF = IF(11253),
      fF = IF(2381),
      MF = IF(2460),
      eF = IF(3365),
      DF = IF(4849),
      LF = IF(4860),
      CF = IF(11273),
      xF = IF(2331),
      aF = IF(4227);
    let qF = null;
    var PF = IF(1490);
    let TF = null;
    const dF = 4,
      XF = "rankBenefitBuy";
    let yF = !1;

    function lF(FF) {
      var cF, IF;
      let {
        popup: KF,
        closePopup: CF
      } = FF;
      const {
        t: xF
      } = (0, YF.F)(), {
        userContext: aF
      } = (0, RF.e)(), qF = (0, fF.e)(), TF = aF.getPlayerRanks().includes(bF.f.rank), lF = (0, AF.useRef)(TF), [HF, OF] = (0, AF.useState)(GF.subscriptionsSold), UF = qF && (0, GF.subscriptionsSold)() && HF, hF = null !== (cF = KF.noteKey) && void 0 !== cF ? cF : qF ? function(FF) {
        return "homes" !== FF.benefit ? null : "rankBenefit:homeLockedTitle" === FF.titleKey ? "rankBenefit:homeLockedHint" : FF.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(KF) : null, mF = qF && (0, oF.e)(bF.f.id, Date.now()), nF = `rankBenefitPopup:${KF.benefit}`, ZF = qF ? UF || !mF ? "cancel" : "content" : "confirm";
      return (0, AF.useEffect)((() => {
        TF && !lF.current && CF(), lF.current = TF
      }), [TF, CF]), (0, PF.jsxs)(JF.f, {
        className: "RankBenefitPopup",
        title: KF.titleKey,
        subtitle: qF ? KF.textKey : null !== (IF = KF.textKeyNoPurchase) && void 0 !== IF ? IF : KF.textKey,
        textOpts: {
          title: KF.params,
          subtitle: KF.params
        },
        confirm: qF ? void 0 : {
          text: "general:ok",
          onClick: CF
        },
        padStartsOn: ZF,
        cancel: qF ? {
          text: "rankBenefit:notNow",
          onClick: CF
        } : void 0,
        footer: qF && (0, PF.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            CF(), (0, eF.q)(KF.benefit, "rankBenefitPopup")
          },
          children: xF("rankBenefit:seeAllBenefits")
        }),
        children: [(0, PF.jsx)(MF.e, {
          className: "RankBenefitPopupLogo"
        }), KF.details && (0, PF.jsx)("ul", {
          className: sF()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: KF.details.length > dF
          }),
          children: KF.details.map((FF => (0, PF.jsx)("li", {
            children: FF
          }, FF)))
        }), hF && (0, PF.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: xF(hF, KF.params)
        }), qF && (0, PF.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, PF.jsx)(pF.c, {
            onOfferedChange: OF,
            labelKey: KF.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0,
            source: nF
          }), mF && (0, PF.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, PF.jsxs)(tF.h, {
              padDefaultFocus: "content" === ZF,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: function() {
                yF ? CF() : ((0, QF.s)(XF), CF(), async function(FF, cF) {
                  yF = !0;
                  try {
                    const IF = uF.m.id,
                      KF = await (0, SF.e)(IF, null, FF, cF);
                    if (!KF) return;
                    const sF = await BF.premiumCurrencyWalletStore.purchase(IF, null, KF, cF);
                    if (null !== sF) return sF === iF.e.rankTierNotSold && (0, DF.e)(IF), void zF.NotificationProvider.showAlertPopup({
                      title: sF,
                      confirmText: "general:ok",
                      unlockPointerKey: "rankBenefitBuyFailed"
                    });
                    (0, rF.reportAnalyticsClick)({
                      id: "store.purchase_done",
                      value: "self:superRank"
                    }), (0, LF.c)(IF)
                  } finally {
                    yF = !1, (0, QF.r)(XF)
                  }
                }(((FF, cF) => {
                  (0, eF.q)(KF.benefit, "rankBenefitPopup"), (0, kF.h)(FF, cF)
                }), nF))
              },
              children: [(0, PF.jsx)("span", {
                className: "StoreCtaLabel",
                children: xF("store:buyDays", {
                  days: uF.m.product.days
                })
              }), (0, PF.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, PF.jsx)(VF.e, {
                  amount: uF.m.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function HF(FF) {
      const cF = function(FF, cF, IF) {
        return null !== cF || FF.onlyWhereSold && !IF() ? void 0 !== FF.limitLine && cF !== FF.benefit ? {
          kind: "line",
          line: FF.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(FF, TF, fF.d);
      if ("open" !== cF.kind) return void("line" === cF.kind && function(FF) {
        var cF;
        aF.e.addMessage({
          content: [FF]
        });
        const IF = null !== (cF = xF.b.get("middleTextLower")) && void 0 !== cF ? cF : "";
        let KF = IF;
        null !== qF && (clearTimeout(qF.timer), IF === qF.line && (KF = qF.replaced)), xF.b.apply({
          middleTextLower: FF
        });
        const sF = setTimeout((() => {
          qF = null, xF.b.get("middleTextLower") === FF && xF.b.apply({
            middleTextLower: KF
          })
        }), CF.i);
        qF = {
          line: FF,
          replaced: KF,
          timer: sF
        }
      }(cF.line));
      TF = FF.benefit, (0, rF.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: FF.benefit
      });
      zF.NotificationProvider.showCustomPopup({
        body: cF => (0, PF.jsx)(lF, {
          popup: FF,
          closePopup: cF
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        TF = null
      }))
    }
  },
  11273: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF,
      i: () => uF,
      j: () => KF
    });
    const KF = "Plugin|RankBenefits|Popup",
      sF = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      AF = 32,
      uF = 4e3,
      iF = 200;

    function bF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const {
        benefit: cF,
        titleKey: IF,
        textKey: KF,
        params: uF,
        lapsed: bF,
        textKeyNoPurchase: oF,
        details: rF,
        noteKey: GF,
        onlyWhereSold: kF,
        limitLine: QF
      } = FF;
      if (YF = cF, !sF.includes(YF) || "string" !== typeof IF || "string" !== typeof KF || "boolean" !== typeof bF) return null;
      var YF;
      const zF = {};
      if ("object" === typeof uF && null !== uF)
        for (const [sF, AF] of Object.entries(uF)) "string" !== typeof AF && "number" !== typeof AF || (zF[sF] = AF);
      const BF = Array.isArray(rF) ? rF.filter((FF => "string" === typeof FF)).slice(0, AF) : [];
      return {
        benefit: cF,
        titleKey: IF,
        textKey: KF,
        params: zF,
        lapsed: bF,
        ..."string" === typeof oF ? {
          textKeyNoPurchase: oF
        } : {},
        ...BF.length > 0 ? {
          details: BF
        } : {},
        ..."string" === typeof GF ? {
          noteKey: GF
        } : {},
        ...!0 === kF ? {
          onlyWhereSold: kF
        } : {},
        ..."string" === typeof QF && "" !== QF ? {
          limitLine: QF.slice(0, iF)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);