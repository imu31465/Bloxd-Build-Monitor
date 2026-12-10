export const id = 226;
export const ids = [226, 227];
export const modules = {
  12127: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      openRankBenefitPopup: () => kN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(77),
      uN = eN(3927),
      KN = eN(4415),
      HN = eN(717),
      FN = eN(1924),
      fN = eN(1842),
      rN = eN(2534),
      dN = eN(4527),
      LN = eN(1531),
      BN = eN(1441),
      jN = eN(1666),
      TN = eN(4334),
      hN = eN(1670),
      RN = eN(4418),
      XN = eN(3964),
      YN = eN(1797),
      gN = eN(1373),
      JN = eN(4866),
      iN = eN(4813),
      wN = eN(2528),
      ZN = eN(2594),
      bN = eN(3748),
      GN = eN(4514),
      sN = eN(4521),
      cN = eN(12132),
      oN = eN(2468),
      yN = eN(5152);
    let CN = null;
    var MN = eN(1521);
    let DN = null;
    const pN = 4,
      vN = "rankBenefitBuy";
    let IN = !1;

    function SN(NN) {
      var nN, eN;
      let {
        popup: tN,
        closePopup: cN
      } = NN;
      const {
        t: oN
      } = (0, BN.D)(), {
        userContext: yN
      } = (0, gN.b)(), CN = (0, wN.e)(), DN = yN.getPlayerRanks().includes(HN.f.rank), SN = (0, VN.useRef)(DN), [kN, UN] = (0, VN.useState)(rN.subscriptionsSold), QN = CN && (0, rN.subscriptionsSold)() && kN, lN = null !== (nN = tN.noteKey) && void 0 !== nN ? nN : CN ? function(NN) {
        return "homes" !== NN.benefit ? null : "rankBenefit:homeLockedTitle" === NN.titleKey ? "rankBenefit:homeLockedHint" : NN.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(tN) : null, xN = CN && (0, FN.f)(HN.f.id, Date.now()), aN = `rankBenefitPopup:${tN.benefit}`, PN = CN ? QN || !xN ? "cancel" : "content" : "confirm";

      function EN() {
        IN ? cN() : ((0, LN.z)(vN), cN(), async function(NN, nN) {
          IN = !0;
          try {
            const eN = uN.k.id,
              tN = await (0, RN.f)(eN, null, NN, nN);
            if (!tN) return;
            const ON = await TN.premiumCurrencyWalletStore.purchase(eN, null, tN, nN);
            if (null !== ON) return ON === KN.e.rankTierNotSold && (0, GN.d)(eN), void jN.NotificationProvider.showAlertPopup({
              title: ON,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, fN.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, sN.b)(eN)
          } finally {
            IN = !1, (0, LN.y)(vN)
          }
        }(((NN, nN) => {
          (0, bN.p)(tN.benefit, "rankBenefitPopup"), (0, dN.f)(NN, nN)
        }), aN))
      }
      return (0, VN.useEffect)((() => {
        DN && !SN.current && cN(), SN.current = DN
      }), [DN, cN]), (0, MN.jsxs)(hN.i, {
        className: "RankBenefitPopup",
        title: tN.titleKey,
        subtitle: CN ? tN.textKey : null !== (eN = tN.textKeyNoPurchase) && void 0 !== eN ? eN : tN.textKey,
        textOpts: {
          title: tN.params,
          subtitle: tN.params
        },
        confirm: CN ? void 0 : {
          text: "general:ok",
          onClick: cN
        },
        padStartsOn: PN,
        cancel: CN ? {
          text: "rankBenefit:notNow",
          onClick: cN
        } : void 0,
        footer: CN && (0, MN.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            cN(), (0, bN.p)(tN.benefit, "rankBenefitPopup")
          },
          children: oN("rankBenefit:seeAllBenefits")
        }),
        children: [(0, MN.jsx)(ZN.e, {
          className: "RankBenefitPopupLogo"
        }), tN.details && (0, MN.jsx)("ul", {
          className: ON()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: tN.details.length > pN
          }),
          children: tN.details.map((NN => (0, MN.jsx)("li", {
            children: NN
          }, NN)))
        }), lN && (0, MN.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: oN(lN, tN.params)
        }), CN && (0, MN.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, MN.jsx)(JN.e, {
            onOfferedChange: UN,
            gold: !0,
            source: aN
          }), xN && QN && (0, MN.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, MN.jsx)(iN.d, {
              days: uN.k.product.days,
              price: uN.k.price,
              onClick: EN
            })
          }), xN && !QN && (0, MN.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, MN.jsxs)(YN.h, {
              padDefaultFocus: "content" === PN,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: EN,
              children: [(0, MN.jsx)("span", {
                className: "StoreCtaLabel",
                children: oN("store:buyDays", {
                  days: uN.k.product.days
                })
              }), (0, MN.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, MN.jsx)(XN.e, {
                  amount: uN.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function kN(NN) {
      const nN = function(NN, nN, eN) {
        return null !== nN || NN.onlyWhereSold && !eN() ? void 0 !== NN.limitLine && nN !== NN.benefit ? {
          kind: "line",
          line: NN.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(NN, DN, wN.d);
      if ("open" !== nN.kind) return void("line" === nN.kind && function(NN) {
        var nN;
        yN.d.addMessage({
          content: [NN]
        });
        const eN = null !== (nN = oN.e.get("middleTextLower")) && void 0 !== nN ? nN : "";
        let tN = eN;
        null !== CN && (clearTimeout(CN.timer), eN === CN.line && (tN = CN.replaced)), oN.e.apply({
          middleTextLower: NN
        });
        const ON = setTimeout((() => {
          CN = null, oN.e.get("middleTextLower") === NN && oN.e.apply({
            middleTextLower: tN
          })
        }), cN.e);
        CN = {
          line: NN,
          replaced: tN,
          timer: ON
        }
      }(nN.line));
      DN = NN.benefit, (0, fN.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: NN.benefit
      });
      jN.NotificationProvider.showCustomPopup({
        body: nN => (0, MN.jsx)(SN, {
          popup: NN,
          closePopup: nN
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        DN = null
      }))
    }
  },
  12132: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      e: () => uN,
      f: () => tN
    });
    const tN = "Plugin|RankBenefits|Popup",
      ON = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      VN = 32,
      uN = 4e3,
      KN = 200;

    function HN(NN) {
      if ("object" !== typeof NN || null === NN) return null;
      const {
        benefit: nN,
        titleKey: eN,
        textKey: tN,
        params: uN,
        lapsed: HN,
        textKeyNoPurchase: FN,
        details: fN,
        noteKey: rN,
        onlyWhereSold: dN,
        limitLine: LN
      } = NN;
      if (BN = nN, !ON.includes(BN) || "string" !== typeof eN || "string" !== typeof tN || "boolean" !== typeof HN) return null;
      var BN;
      const jN = {};
      if ("object" === typeof uN && null !== uN)
        for (const [ON, VN] of Object.entries(uN)) "string" !== typeof VN && "number" !== typeof VN || (jN[ON] = VN);
      const TN = Array.isArray(fN) ? fN.filter((NN => "string" === typeof NN)).slice(0, VN) : [];
      return {
        benefit: nN,
        titleKey: eN,
        textKey: tN,
        params: jN,
        lapsed: HN,
        ..."string" === typeof FN ? {
          textKeyNoPurchase: FN
        } : {},
        ...TN.length > 0 ? {
          details: TN
        } : {},
        ..."string" === typeof rN ? {
          noteKey: rN
        } : {},
        ...!0 === dN ? {
          onlyWhereSold: dN
        } : {},
        ..."string" === typeof LN && "" !== LN ? {
          limitLine: LN.slice(0, KN)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);