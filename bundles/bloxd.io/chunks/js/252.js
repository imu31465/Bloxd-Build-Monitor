export const id = 252;
export const ids = [252, 253];
export const modules = {
  12665: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      openRankBenefitPopup: () => RD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(4090),
      dD = FD(4514),
      uD = FD(693),
      pD = FD(1988),
      zD = FD(1902),
      jD = FD(2227),
      tD = FD(4674),
      eD = FD(1564),
      yD = FD(1447),
      hD = FD(1748),
      rD = FD(2326),
      GD = FD(1755),
      BD = FD(4518),
      LD = FD(2449),
      SD = FD(1862),
      fD = FD(1385),
      nD = FD(5092),
      qD = FD(5004),
      ID = FD(2801),
      cD = FD(2845),
      CD = FD(3881),
      ZD = FD(4664),
      VD = FD(4668),
      bD = FD(12670),
      TD = FD(2742),
      iD = FD(5427);
    let mD = null;
    var KD = FD(1349);
    let ED = null;
    const YD = 4,
      MD = "rankBenefitBuy";
    let ND = !1;

    function aD(DD) {
      var JD, FD;
      let {
        popup: kD,
        placement: bD,
        closePopup: TD
      } = DD;
      const {
        t: iD
      } = (0, yD.I)(), {
        userContext: mD
      } = (0, fD.b)(), ED = (0, ID.g)(), aD = mD.getPlayerRanks().includes(uD.d.rank), RD = (0, UD.useRef)(aD), [HD, oD] = (0, UD.useState)(jD.subscriptionsSold), gD = ED && (0, jD.subscriptionsSold)() && HD, vD = null !== (JD = kD.noteKey) && void 0 !== JD ? JD : ED ? function(DD) {
        return "homes" !== DD.benefit ? null : "rankBenefit:homeLockedTitle" === DD.titleKey ? "rankBenefit:homeLockedHint" : DD.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(kD) : null, PD = ED && (0, pD.g)(uD.d.id, Date.now()), lD = (0, qD.g)(PD && gD), OD = (0, qD.e)(ED), QD = function(DD, JD) {
        return null === JD ? `rankBenefitPopup:${DD}` : `rankBenefitPopup:${DD}:${JD}`
      }(kD.benefit, bD), XD = ED ? gD || !PD ? "cancel" : "content" : "confirm";

      function wD() {
        ND ? TD() : ((0, eD.A)(MD), TD(), async function(DD, JD) {
          ND = !0;
          try {
            const FD = xD.h.id,
              kD = await (0, BD.i)(FD, null, DD, JD);
            if (!kD) return;
            const sD = await rD.premiumCurrencyWalletStore.purchase(FD, null, kD, JD);
            if (null !== sD) return sD === dD.f.rankTierNotSold && (0, ZD.c)(FD), void hD.NotificationProvider.showAlertPopup({
              title: sD,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, zD.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, VD.b)(FD)
          } finally {
            ND = !1, (0, eD.z)(MD)
          }
        }(((DD, JD) => {
          (0, CD.x)(kD.benefit, QD), (0, tD.e)(DD, JD)
        }), QD))
      }
      return (0, UD.useEffect)((() => {
        aD && !RD.current && TD(), RD.current = aD
      }), [aD, TD]), (0, KD.jsxs)(GD.g, {
        className: "RankBenefitPopup",
        title: kD.titleKey,
        subtitle: ED ? kD.textKey : null !== (FD = kD.textKeyNoPurchase) && void 0 !== FD ? FD : kD.textKey,
        textOpts: {
          title: kD.params,
          subtitle: kD.params
        },
        confirm: ED ? void 0 : {
          text: "general:ok",
          onClick: TD
        },
        padStartsOn: XD,
        cancel: ED ? {
          text: "rankBenefit:notNow",
          onClick: TD
        } : void 0,
        footer: ED && (0, KD.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            TD(), (0, CD.x)(kD.benefit, QD)
          },
          children: iD("rankBenefit:seeAllBenefits")
        }),
        children: [(0, KD.jsx)(cD.e, {
          className: "RankBenefitPopupLogo"
        }), kD.details && (0, KD.jsx)("ul", {
          className: sD()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: kD.details.length > YD
          }),
          children: kD.details.map((DD => (0, KD.jsx)("li", {
            children: DD
          }, DD)))
        }), vD && (0, KD.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: iD(vD, kD.params)
        }), ED && (0, KD.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, KD.jsx)(nD.d, {
            onOfferedChange: oD,
            gold: !0,
            source: QD,
            inPopup: !0,
            lapsed: kD.lapsed
          }), lD && (0, KD.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, KD.jsx)(qD.d, {
              days: xD.h.product.days,
              price: xD.h.price,
              onClick: wD
            })
          }), PD && !lD && (0, KD.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, KD.jsxs)(SD.l, {
              className: sD()({
                GemSalientB: OD
              }),
              padDefaultFocus: "content" === XD,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: wD,
              children: [(0, KD.jsx)("span", {
                className: "StoreCtaLabel",
                children: iD("store:buyDays", {
                  days: xD.h.product.days
                })
              }), (0, KD.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, KD.jsx)(LD.d, {
                  amount: xD.h.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function RD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const FD = function(DD, JD, FD) {
        return null !== JD || DD.onlyWhereSold && !FD() ? void 0 !== DD.limitLine && JD !== DD.benefit ? {
          kind: "line",
          line: DD.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(DD, ED, ID.e);
      if ("open" !== FD.kind) return void("line" === FD.kind && function(DD) {
        var JD;
        iD.e.addMessage({
          content: [DD]
        });
        const FD = null !== (JD = TD.e.get("middleTextLower")) && void 0 !== JD ? JD : "";
        let kD = FD;
        null !== mD && (clearTimeout(mD.timer), FD === mD.line && (kD = mD.replaced)), TD.e.apply({
          middleTextLower: DD
        });
        const sD = setTimeout((() => {
          mD = null, TD.e.get("middleTextLower") === DD && TD.e.apply({
            middleTextLower: kD
          })
        }), bD.d);
        mD = {
          line: DD,
          replaced: kD,
          timer: sD
        }
      }(FD.line));
      ED = DD.benefit, (0, zD.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: DD.benefit
      });
      hD.NotificationProvider.showCustomPopup({
        body: FD => (0, KD.jsx)(aD, {
          popup: DD,
          placement: JD,
          closePopup: FD
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        ED = null
      }))
    }
  },
  12670: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      d: () => xD,
      g: () => kD
    });
    const kD = "Plugin|RankBenefits|Popup",
      sD = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      UD = 32,
      xD = 4e3,
      dD = 200;

    function uD(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const {
        benefit: JD,
        titleKey: FD,
        textKey: kD,
        params: xD,
        lapsed: uD,
        textKeyNoPurchase: pD,
        details: zD,
        noteKey: jD,
        onlyWhereSold: tD,
        limitLine: eD
      } = DD;
      if (yD = JD, !sD.includes(yD) || "string" !== typeof FD || "string" !== typeof kD || "boolean" !== typeof uD) return null;
      var yD;
      const hD = {};
      if ("object" === typeof xD && null !== xD)
        for (const [sD, UD] of Object.entries(xD)) "string" !== typeof UD && "number" !== typeof UD || (hD[sD] = UD);
      const rD = Array.isArray(zD) ? zD.filter((DD => "string" === typeof DD)).slice(0, UD) : [];
      return {
        benefit: JD,
        titleKey: FD,
        textKey: kD,
        params: hD,
        lapsed: uD,
        ..."string" === typeof pD ? {
          textKeyNoPurchase: pD
        } : {},
        ...rD.length > 0 ? {
          details: rD
        } : {},
        ..."string" === typeof jD ? {
          noteKey: jD
        } : {},
        ...!0 === tD ? {
          onlyWhereSold: tD
        } : {},
        ..."string" === typeof eD && "" !== eD ? {
          limitLine: eD.slice(0, dD)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);