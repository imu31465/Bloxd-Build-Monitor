export const id = 242;
export const ids = [242, 243];
export const modules = {
  12279: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      openRankBenefitPopup: () => NO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(3998),
      dO = EO(4449),
      BO = EO(672),
      HO = EO(1885),
      QO = EO(1787),
      hO = EO(2531),
      VO = EO(4597),
      tO = EO(1468),
      gO = EO(1358),
      wO = EO(1631),
      bO = EO(4374),
      DO = EO(1637),
      UO = EO(4455),
      RO = EO(4038),
      KO = EO(1768),
      cO = EO(1284),
      FO = EO(4919),
      fO = EO(4881),
      GO = EO(2523),
      ZO = EO(2593),
      vO = EO(3811),
      JO = EO(4592),
      pO = EO(4594),
      mO = EO(12286),
      jO = EO(2463),
      sO = EO(5228);
    let oO = null;
    var iO = EO(1265);
    let lO = null;
    const TO = 4,
      uO = "rankBenefitBuy";
    let qO = !1;

    function xO(OO) {
      var yO, EO;
      let {
        popup: kO,
        placement: mO,
        closePopup: jO
      } = OO;
      const {
        t: sO
      } = (0, gO.B)(), {
        userContext: oO
      } = (0, cO.d)(), lO = (0, GO.h)(), xO = oO.getPlayerRanks().includes(BO.g.rank), NO = (0, zO.useRef)(xO), [IO, YO] = (0, zO.useState)(hO.subscriptionsSold), XO = lO && (0, hO.subscriptionsSold)() && IO, aO = null !== (yO = kO.noteKey) && void 0 !== yO ? yO : lO ? function(OO) {
        return "homes" !== OO.benefit ? null : "rankBenefit:homeLockedTitle" === OO.titleKey ? "rankBenefit:homeLockedHint" : OO.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(kO) : null, CO = lO && (0, HO.e)(BO.g.id, Date.now()), PO = (0, fO.i)(CO && XO), rO = function(OO, yO) {
        return null === yO ? `rankBenefitPopup:${OO}` : `rankBenefitPopup:${OO}:${yO}`
      }(kO.benefit, mO), WO = lO ? XO || !CO ? "cancel" : "content" : "confirm";

      function AO() {
        qO ? jO() : ((0, tO.C)(uO), jO(), async function(OO, yO) {
          qO = !0;
          try {
            const EO = nO.p.id,
              kO = await (0, UO.i)(EO, null, OO, yO);
            if (!kO) return;
            const LO = await bO.premiumCurrencyWalletStore.purchase(EO, null, kO, yO);
            if (null !== LO) return LO === dO.b.rankTierNotSold && (0, JO.c)(EO), void wO.NotificationProvider.showAlertPopup({
              title: LO,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, QO.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, pO.b)(EO)
          } finally {
            qO = !1, (0, tO.y)(uO)
          }
        }(((OO, yO) => {
          (0, vO.p)(kO.benefit, rO), (0, VO.e)(OO, yO)
        }), rO))
      }
      return (0, zO.useEffect)((() => {
        xO && !NO.current && jO(), NO.current = xO
      }), [xO, jO]), (0, iO.jsxs)(DO.g, {
        className: "RankBenefitPopup",
        title: kO.titleKey,
        subtitle: lO ? kO.textKey : null !== (EO = kO.textKeyNoPurchase) && void 0 !== EO ? EO : kO.textKey,
        textOpts: {
          title: kO.params,
          subtitle: kO.params
        },
        confirm: lO ? void 0 : {
          text: "general:ok",
          onClick: jO
        },
        padStartsOn: WO,
        cancel: lO ? {
          text: "rankBenefit:notNow",
          onClick: jO
        } : void 0,
        footer: lO && (0, iO.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            jO(), (0, vO.p)(kO.benefit, rO)
          },
          children: sO("rankBenefit:seeAllBenefits")
        }),
        children: [(0, iO.jsx)(ZO.b, {
          className: "RankBenefitPopupLogo"
        }), kO.details && (0, iO.jsx)("ul", {
          className: LO()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: kO.details.length > TO
          }),
          children: kO.details.map((OO => (0, iO.jsx)("li", {
            children: OO
          }, OO)))
        }), aO && (0, iO.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: sO(aO, kO.params)
        }), lO && (0, iO.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, iO.jsx)(FO.e, {
            onOfferedChange: YO,
            gold: !0,
            source: rO,
            inPopup: !0
          }), PO && (0, iO.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, iO.jsx)(fO.e, {
              days: nO.p.product.days,
              price: nO.p.price,
              onClick: AO
            })
          }), CO && !PO && (0, iO.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, iO.jsxs)(KO.g, {
              padDefaultFocus: "content" === WO,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: AO,
              children: [(0, iO.jsx)("span", {
                className: "StoreCtaLabel",
                children: sO("store:buyDays", {
                  days: nO.p.product.days
                })
              }), (0, iO.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, iO.jsx)(RO.b, {
                  amount: nO.p.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function NO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const EO = function(OO, yO, EO) {
        return null !== yO || OO.onlyWhereSold && !EO() ? void 0 !== OO.limitLine && yO !== OO.benefit ? {
          kind: "line",
          line: OO.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(OO, lO, GO.d);
      if ("open" !== EO.kind) return void("line" === EO.kind && function(OO) {
        var yO;
        sO.c.addMessage({
          content: [OO]
        });
        const EO = null !== (yO = jO.e.get("middleTextLower")) && void 0 !== yO ? yO : "";
        let kO = EO;
        null !== oO && (clearTimeout(oO.timer), EO === oO.line && (kO = oO.replaced)), jO.e.apply({
          middleTextLower: OO
        });
        const LO = setTimeout((() => {
          oO = null, jO.e.get("middleTextLower") === OO && jO.e.apply({
            middleTextLower: kO
          })
        }), mO.e);
        oO = {
          line: OO,
          replaced: kO,
          timer: LO
        }
      }(EO.line));
      lO = OO.benefit, (0, QO.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: OO.benefit
      });
      wO.NotificationProvider.showCustomPopup({
        body: EO => (0, iO.jsx)(xO, {
          popup: OO,
          placement: yO,
          closePopup: EO
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        lO = null
      }))
    }
  },
  12286: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      e: () => nO,
      i: () => kO
    });
    const kO = "Plugin|RankBenefits|Popup",
      LO = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      zO = 32,
      nO = 4e3,
      dO = 200;

    function BO(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const {
        benefit: yO,
        titleKey: EO,
        textKey: kO,
        params: nO,
        lapsed: BO,
        textKeyNoPurchase: HO,
        details: QO,
        noteKey: hO,
        onlyWhereSold: VO,
        limitLine: tO
      } = OO;
      if (gO = yO, !LO.includes(gO) || "string" !== typeof EO || "string" !== typeof kO || "boolean" !== typeof BO) return null;
      var gO;
      const wO = {};
      if ("object" === typeof nO && null !== nO)
        for (const [LO, zO] of Object.entries(nO)) "string" !== typeof zO && "number" !== typeof zO || (wO[LO] = zO);
      const bO = Array.isArray(QO) ? QO.filter((OO => "string" === typeof OO)).slice(0, zO) : [];
      return {
        benefit: yO,
        titleKey: EO,
        textKey: kO,
        params: wO,
        lapsed: BO,
        ..."string" === typeof HO ? {
          textKeyNoPurchase: HO
        } : {},
        ...bO.length > 0 ? {
          details: bO
        } : {},
        ..."string" === typeof hO ? {
          noteKey: hO
        } : {},
        ...!0 === VO ? {
          onlyWhereSold: VO
        } : {},
        ..."string" === typeof tO && "" !== tO ? {
          limitLine: tO.slice(0, dO)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);