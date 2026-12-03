export const id = 220;
export const ids = [220, 221];
export const modules = {
  11269: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      openRankBenefitPopup: () => DI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(73),
      eI = sI(3714),
      gI = sI(4842),
      MI = sI(709),
      OI = sI(1981),
      lI = sI(1872),
      AI = sI(2528),
      cI = sI(4948),
      zI = sI(1587),
      JI = sI(1468),
      qI = sI(1703),
      XI = sI(4117),
      wI = sI(1710),
      EI = sI(4792),
      kI = sI(3807),
      bI = sI(1829),
      xI = sI(1388),
      SI = sI(11278),
      HI = sI(2526),
      pI = sI(2596),
      vI = sI(3462),
      KI = sI(4986),
      rI = sI(4995),
      dI = sI(11300),
      jI = sI(2473),
      nI = sI(4308);
    let ZI = null;
    var LI = sI(1575);
    let CI = null;
    const FI = 4,
      iI = "rankBenefitBuy";
    let mI = !1;

    function VI(II) {
      var RI, sI;
      let {
        popup: WI,
        closePopup: dI
      } = II;
      const {
        t: jI
      } = (0, JI.H)(), {
        userContext: nI
      } = (0, xI.b)(), ZI = (0, HI.g)(), CI = nI.getPlayerRanks().includes(MI.d.rank), VI = (0, TI.useRef)(CI), [DI, BI] = (0, TI.useState)(AI.subscriptionsSold), tI = ZI && (0, AI.subscriptionsSold)() && DI, fI = null !== (RI = WI.noteKey) && void 0 !== RI ? RI : ZI ? function(II) {
        return "homes" !== II.benefit ? null : "rankBenefit:homeLockedTitle" === II.titleKey ? "rankBenefit:homeLockedHint" : II.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(WI) : null, YI = ZI && (0, OI.e)(MI.d.id, Date.now()), UI = `rankBenefitPopup:${WI.benefit}`, GI = ZI ? tI || !YI ? "cancel" : "content" : "confirm";
      return (0, TI.useEffect)((() => {
        CI && !VI.current && dI(), VI.current = CI
      }), [CI, dI]), (0, LI.jsxs)(wI.k, {
        className: "RankBenefitPopup",
        title: WI.titleKey,
        subtitle: ZI ? WI.textKey : null !== (sI = WI.textKeyNoPurchase) && void 0 !== sI ? sI : WI.textKey,
        textOpts: {
          title: WI.params,
          subtitle: WI.params
        },
        confirm: ZI ? void 0 : {
          text: "general:ok",
          onClick: dI
        },
        padStartsOn: GI,
        cancel: ZI ? {
          text: "rankBenefit:notNow",
          onClick: dI
        } : void 0,
        footer: ZI && (0, LI.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            dI(), (0, vI.o)(WI.benefit, "rankBenefitPopup")
          },
          children: jI("rankBenefit:seeAllBenefits")
        }),
        children: [(0, LI.jsx)(pI.e, {
          className: "RankBenefitPopupLogo"
        }), WI.details && (0, LI.jsx)("ul", {
          className: QI()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: WI.details.length > FI
          }),
          children: WI.details.map((II => (0, LI.jsx)("li", {
            children: II
          }, II)))
        }), fI && (0, LI.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: jI(fI, WI.params)
        }), ZI && (0, LI.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, LI.jsx)(SI.c, {
            onOfferedChange: BI,
            labelKey: WI.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0,
            source: UI
          }), YI && (0, LI.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, LI.jsxs)(bI.k, {
              padDefaultFocus: "content" === GI,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: function() {
                mI ? dI() : ((0, zI.u)(iI), dI(), async function(II, RI) {
                  mI = !0;
                  try {
                    const sI = eI.k.id,
                      WI = await (0, EI.d)(sI, null, II, RI);
                    if (!WI) return;
                    const QI = await XI.premiumCurrencyWalletStore.purchase(sI, null, WI, RI);
                    if (null !== QI) return QI === gI.b.rankTierNotSold && (0, KI.c)(sI), void qI.NotificationProvider.showAlertPopup({
                      title: QI,
                      confirmText: "general:ok",
                      unlockPointerKey: "rankBenefitBuyFailed"
                    });
                    (0, lI.reportAnalyticsClick)({
                      id: "store.purchase_done",
                      value: "self:superRank"
                    }), (0, rI.b)(sI)
                  } finally {
                    mI = !1, (0, zI.r)(iI)
                  }
                }(((II, RI) => {
                  (0, vI.o)(WI.benefit, "rankBenefitPopup"), (0, cI.h)(II, RI)
                }), UI))
              },
              children: [(0, LI.jsx)("span", {
                className: "StoreCtaLabel",
                children: jI("store:buyDays", {
                  days: eI.k.product.days
                })
              }), (0, LI.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, LI.jsx)(kI.c, {
                  amount: eI.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function DI(II) {
      const RI = function(II, RI, sI) {
        return null !== RI || II.onlyWhereSold && !sI() ? void 0 !== II.limitLine && RI !== II.benefit ? {
          kind: "line",
          line: II.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(II, CI, HI.e);
      if ("open" !== RI.kind) return void("line" === RI.kind && function(II) {
        var RI;
        nI.e.addMessage({
          content: [II]
        });
        const sI = null !== (RI = jI.c.get("middleTextLower")) && void 0 !== RI ? RI : "";
        let WI = sI;
        null !== ZI && (clearTimeout(ZI.timer), sI === ZI.line && (WI = ZI.replaced)), jI.c.apply({
          middleTextLower: II
        });
        const QI = setTimeout((() => {
          ZI = null, jI.c.get("middleTextLower") === II && jI.c.apply({
            middleTextLower: WI
          })
        }), dI.c);
        ZI = {
          line: II,
          replaced: WI,
          timer: QI
        }
      }(RI.line));
      CI = II.benefit, (0, lI.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: II.benefit
      });
      qI.NotificationProvider.showCustomPopup({
        body: RI => (0, LI.jsx)(VI, {
          popup: II,
          closePopup: RI
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        CI = null
      }))
    }
  },
  11300: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      c: () => eI,
      e: () => WI
    });
    const WI = "Plugin|RankBenefits|Popup",
      QI = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      TI = 32,
      eI = 4e3,
      gI = 200;

    function MI(II) {
      if ("object" !== typeof II || null === II) return null;
      const {
        benefit: RI,
        titleKey: sI,
        textKey: WI,
        params: eI,
        lapsed: MI,
        textKeyNoPurchase: OI,
        details: lI,
        noteKey: AI,
        onlyWhereSold: cI,
        limitLine: zI
      } = II;
      if (JI = RI, !QI.includes(JI) || "string" !== typeof sI || "string" !== typeof WI || "boolean" !== typeof MI) return null;
      var JI;
      const qI = {};
      if ("object" === typeof eI && null !== eI)
        for (const [QI, TI] of Object.entries(eI)) "string" !== typeof TI && "number" !== typeof TI || (qI[QI] = TI);
      const XI = Array.isArray(lI) ? lI.filter((II => "string" === typeof II)).slice(0, TI) : [];
      return {
        benefit: RI,
        titleKey: sI,
        textKey: WI,
        params: qI,
        lapsed: MI,
        ..."string" === typeof OI ? {
          textKeyNoPurchase: OI
        } : {},
        ...XI.length > 0 ? {
          details: XI
        } : {},
        ..."string" === typeof AI ? {
          noteKey: AI
        } : {},
        ...!0 === cI ? {
          onlyWhereSold: cI
        } : {},
        ..."string" === typeof zI && "" !== zI ? {
          limitLine: zI.slice(0, gI)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);