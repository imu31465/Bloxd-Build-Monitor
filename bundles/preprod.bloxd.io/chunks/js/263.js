export const id = 263;
export const ids = [263, 264];
export const modules = {
  13267: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      openRankBenefitPopup: () => rO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(4133),
      uO = MO(4636),
      kO = MO(647),
      aO = MO(2056),
      QO = MO(1960),
      LO = MO(2685),
      gO = MO(4792),
      zO = MO(1609),
      EO = MO(1489),
      PO = MO(1804),
      xO = MO(4571),
      XO = MO(1809),
      pO = MO(4645),
      wO = MO(4203),
      CO = MO(1940),
      ZO = MO(1410),
      KO = MO(5200),
      UO = MO(5127),
      sO = MO(2680),
      AO = MO(2768),
      RO = MO(3936),
      jO = MO(4780),
      eO = MO(4783),
      yO = MO(13275),
      iO = MO(2627),
      YO = MO(5492);
    let WO = null;
    var fO = MO(1386);
    let NO = null;
    const lO = 4,
      dO = "rankBenefitBuy";
    let qO = !1;

    function hO(OO) {
      var DO, MO;
      let {
        popup: TO,
        placement: yO,
        closePopup: iO
      } = OO;
      const {
        t: YO
      } = (0, EO.E)(), {
        userContext: WO
      } = (0, ZO.d)(), NO = (0, sO.f)(), hO = WO.getPlayerRanks().includes(kO.d.rank), rO = (0, HO.useRef)(hO), [cO, JO] = (0, HO.useState)(LO.subscriptionsSold), BO = NO && (0, LO.subscriptionsSold)() && cO, mO = null !== (DO = TO.noteKey) && void 0 !== DO ? DO : NO ? function(OO) {
        return "homes" !== OO.benefit ? null : "rankBenefit:homeLockedTitle" === OO.titleKey ? "rankBenefit:homeLockedHint" : OO.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(TO) : null, FO = NO && (0, aO.i)(kO.d.id, Date.now()), tO = (0, UO.j)(FO && BO), oO = (0, UO.f)(NO), vO = function(OO, DO) {
        return null === DO ? `rankBenefitPopup:${OO}` : `rankBenefitPopup:${OO}:${DO}`
      }(TO.benefit, yO), VO = NO ? BO || !FO ? "cancel" : "content" : "confirm";

      function bO() {
        qO ? iO() : ((0, zO.s)(dO), iO(), async function(OO, DO) {
          qO = !0;
          try {
            const MO = IO.l.id,
              TO = await (0, pO.h)(MO, null, OO, DO);
            if (!TO) return;
            const SO = await xO.premiumCurrencyWalletStore.purchase(MO, null, TO, DO);
            if (null !== SO) return SO === uO.d.rankTierNotSold && (0, jO.b)(MO), void PO.NotificationProvider.showAlertPopup({
              title: SO,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, QO.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, eO.d)(MO)
          } finally {
            qO = !1, (0, zO.p)(dO)
          }
        }(((OO, DO) => {
          (0, RO.p)(TO.benefit, vO), (0, gO.g)(OO, DO)
        }), vO))
      }
      return (0, HO.useEffect)((() => {
        hO && !rO.current && iO(), rO.current = hO
      }), [hO, iO]), (0, fO.jsxs)(XO.h, {
        className: "RankBenefitPopup",
        title: TO.titleKey,
        subtitle: NO ? TO.textKey : null !== (MO = TO.textKeyNoPurchase) && void 0 !== MO ? MO : TO.textKey,
        textOpts: {
          title: TO.params,
          subtitle: TO.params
        },
        confirm: NO ? void 0 : {
          text: "general:ok",
          onClick: iO
        },
        padStartsOn: VO,
        cancel: NO ? {
          text: "rankBenefit:notNow",
          onClick: iO
        } : void 0,
        footer: NO && (0, fO.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            iO(), (0, RO.p)(TO.benefit, vO)
          },
          children: YO("rankBenefit:seeAllBenefits")
        }),
        children: [(0, fO.jsx)(AO.e, {
          className: "RankBenefitPopupLogo"
        }), TO.details && (0, fO.jsx)("ul", {
          className: SO()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: TO.details.length > lO
          }),
          children: TO.details.map((OO => (0, fO.jsx)("li", {
            children: OO
          }, OO)))
        }), mO && (0, fO.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: YO(mO, TO.params)
        }), NO && (0, fO.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, fO.jsx)(KO.e, {
            onOfferedChange: JO,
            gold: !0,
            source: vO,
            inPopup: !0,
            lapsed: TO.lapsed
          }), tO && (0, fO.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, fO.jsx)(UO.b, {
              days: IO.l.product.days,
              price: IO.l.price,
              onClick: bO
            })
          }), FO && !tO && (0, fO.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, fO.jsxs)(CO.i, {
              className: SO()({
                GemSalientB: oO
              }),
              padDefaultFocus: "content" === VO,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: bO,
              children: [(0, fO.jsx)("span", {
                className: "StoreCtaLabel",
                children: YO("store:buyDays", {
                  days: IO.l.product.days
                })
              }), (0, fO.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, fO.jsx)(wO.j, {
                  amount: IO.l.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function rO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const MO = function(OO, DO, MO) {
        return null !== DO || OO.onlyWhereSold && !MO() ? void 0 !== OO.limitLine && DO !== OO.benefit ? {
          kind: "line",
          line: OO.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(OO, NO, sO.b);
      if ("open" !== MO.kind) return void("line" === MO.kind && function(OO) {
        var DO;
        YO.d.addMessage({
          content: [OO]
        });
        const MO = null !== (DO = iO.c.get("middleTextLower")) && void 0 !== DO ? DO : "";
        let TO = MO;
        null !== WO && (clearTimeout(WO.timer), MO === WO.line && (TO = WO.replaced)), iO.c.apply({
          middleTextLower: OO
        });
        const SO = setTimeout((() => {
          WO = null, iO.c.get("middleTextLower") === OO && iO.c.apply({
            middleTextLower: TO
          })
        }), yO.d);
        WO = {
          line: OO,
          replaced: TO,
          timer: SO
        }
      }(MO.line));
      NO = OO.benefit, (0, QO.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: OO.benefit
      });
      PO.NotificationProvider.showCustomPopup({
        body: MO => (0, fO.jsx)(hO, {
          popup: OO,
          placement: DO,
          closePopup: MO
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        NO = null
      }))
    }
  },
  13275: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      d: () => IO,
      f: () => TO
    });
    const TO = "Plugin|RankBenefits|Popup",
      SO = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      HO = 32,
      IO = 4e3,
      uO = 200;

    function kO(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const {
        benefit: DO,
        titleKey: MO,
        textKey: TO,
        params: IO,
        lapsed: kO,
        textKeyNoPurchase: aO,
        details: QO,
        noteKey: LO,
        onlyWhereSold: gO,
        limitLine: zO
      } = OO;
      if (EO = DO, !SO.includes(EO) || "string" !== typeof MO || "string" !== typeof TO || "boolean" !== typeof kO) return null;
      var EO;
      const PO = {};
      if ("object" === typeof IO && null !== IO)
        for (const [SO, HO] of Object.entries(IO)) "string" !== typeof HO && "number" !== typeof HO || (PO[SO] = HO);
      const xO = Array.isArray(QO) ? QO.filter((OO => "string" === typeof OO)).slice(0, HO) : [];
      return {
        benefit: DO,
        titleKey: MO,
        textKey: TO,
        params: PO,
        lapsed: kO,
        ..."string" === typeof aO ? {
          textKeyNoPurchase: aO
        } : {},
        ...xO.length > 0 ? {
          details: xO
        } : {},
        ..."string" === typeof LO ? {
          noteKey: LO
        } : {},
        ...!0 === gO ? {
          onlyWhereSold: gO
        } : {},
        ..."string" === typeof zO && "" !== zO ? {
          limitLine: zO.slice(0, uO)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);