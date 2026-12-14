export const id = 242;
export const ids = [242, 243];
export const modules = {
  12521: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      openRankBenefitPopup: () => UY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(4084),
      BY = bY(4550),
      VY = bY(700),
      yY = bY(2007),
      pY = bY(1932),
      ZY = bY(2623),
      fY = bY(4707),
      CY = bY(1626),
      oY = bY(1517),
      FY = bY(1776),
      xY = bY(4492),
      KY = bY(1785),
      eY = bY(4558),
      DY = bY(4120),
      GY = bY(1900),
      AY = bY(1440),
      LY = bY(5030),
      mY = bY(4997),
      PY = bY(2617),
      rY = bY(2693),
      jY = bY(3874),
      cY = bY(4701),
      hY = bY(4704),
      wY = bY(12523),
      dY = bY(2569),
      gY = bY(5345);
    let zY = null;
    var iY = bY(1418);
    let uY = null;
    const OY = 4,
      WY = "rankBenefitBuy";
    let tY = !1;

    function EY(YY) {
      var QY, bY;
      let {
        popup: lY,
        placement: wY,
        closePopup: dY
      } = YY;
      const {
        t: gY
      } = (0, oY.B)(), {
        userContext: zY
      } = (0, AY.c)(), uY = (0, PY.d)(), EY = zY.getPlayerRanks().includes(VY.g.rank), UY = (0, vY.useRef)(EY), [NY, IY] = (0, vY.useState)(ZY.subscriptionsSold), sY = uY && (0, ZY.subscriptionsSold)() && NY, nY = null !== (QY = lY.noteKey) && void 0 !== QY ? QY : uY ? function(YY) {
        return "homes" !== YY.benefit ? null : "rankBenefit:homeLockedTitle" === YY.titleKey ? "rankBenefit:homeLockedHint" : YY.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(lY) : null, MY = uY && (0, yY.h)(VY.g.id, Date.now()), aY = (0, mY.e)(MY && sY), XY = function(YY, QY) {
        return null === QY ? `rankBenefitPopup:${YY}` : `rankBenefitPopup:${YY}:${QY}`
      }(lY.benefit, wY), TY = uY ? sY || !MY ? "cancel" : "content" : "confirm";

      function RY() {
        tY ? dY() : ((0, CY.v)(WY), dY(), async function(YY, QY) {
          tY = !0;
          try {
            const bY = qY.i.id,
              lY = await (0, eY.f)(bY, null, YY, QY);
            if (!lY) return;
            const HY = await xY.premiumCurrencyWalletStore.purchase(bY, null, lY, QY);
            if (null !== HY) return HY === BY.c.rankTierNotSold && (0, cY.e)(bY), void FY.NotificationProvider.showAlertPopup({
              title: HY,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, pY.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, hY.b)(bY)
          } finally {
            tY = !1, (0, CY.u)(WY)
          }
        }(((YY, QY) => {
          (0, jY.p)(lY.benefit, XY), (0, fY.e)(YY, QY)
        }), XY))
      }
      return (0, vY.useEffect)((() => {
        EY && !UY.current && dY(), UY.current = EY
      }), [EY, dY]), (0, iY.jsxs)(KY.h, {
        className: "RankBenefitPopup",
        title: lY.titleKey,
        subtitle: uY ? lY.textKey : null !== (bY = lY.textKeyNoPurchase) && void 0 !== bY ? bY : lY.textKey,
        textOpts: {
          title: lY.params,
          subtitle: lY.params
        },
        confirm: uY ? void 0 : {
          text: "general:ok",
          onClick: dY
        },
        padStartsOn: TY,
        cancel: uY ? {
          text: "rankBenefit:notNow",
          onClick: dY
        } : void 0,
        footer: uY && (0, iY.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            dY(), (0, jY.p)(lY.benefit, XY)
          },
          children: gY("rankBenefit:seeAllBenefits")
        }),
        children: [(0, iY.jsx)(rY.d, {
          className: "RankBenefitPopupLogo"
        }), lY.details && (0, iY.jsx)("ul", {
          className: HY()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: lY.details.length > OY
          }),
          children: lY.details.map((YY => (0, iY.jsx)("li", {
            children: YY
          }, YY)))
        }), nY && (0, iY.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: gY(nY, lY.params)
        }), uY && (0, iY.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, iY.jsx)(LY.d, {
            onOfferedChange: IY,
            gold: !0,
            source: XY,
            inPopup: !0
          }), aY && (0, iY.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, iY.jsx)(mY.c, {
              days: qY.i.product.days,
              price: qY.i.price,
              onClick: RY
            })
          }), MY && !aY && (0, iY.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, iY.jsxs)(GY.g, {
              padDefaultFocus: "content" === TY,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: RY,
              children: [(0, iY.jsx)("span", {
                className: "StoreCtaLabel",
                children: gY("store:buyDays", {
                  days: qY.i.product.days
                })
              }), (0, iY.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, iY.jsx)(DY.c, {
                  amount: qY.i.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function UY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const bY = function(YY, QY, bY) {
        return null !== QY || YY.onlyWhereSold && !bY() ? void 0 !== YY.limitLine && QY !== YY.benefit ? {
          kind: "line",
          line: YY.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(YY, uY, PY.c);
      if ("open" !== bY.kind) return void("line" === bY.kind && function(YY) {
        var QY;
        gY.e.addMessage({
          content: [YY]
        });
        const bY = null !== (QY = dY.c.get("middleTextLower")) && void 0 !== QY ? QY : "";
        let lY = bY;
        null !== zY && (clearTimeout(zY.timer), bY === zY.line && (lY = zY.replaced)), dY.c.apply({
          middleTextLower: YY
        });
        const HY = setTimeout((() => {
          zY = null, dY.c.get("middleTextLower") === YY && dY.c.apply({
            middleTextLower: lY
          })
        }), wY.g);
        zY = {
          line: YY,
          replaced: lY,
          timer: HY
        }
      }(bY.line));
      uY = YY.benefit, (0, pY.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: YY.benefit
      });
      FY.NotificationProvider.showCustomPopup({
        body: bY => (0, iY.jsx)(EY, {
          popup: YY,
          placement: QY,
          closePopup: bY
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        uY = null
      }))
    }
  },
  12523: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY,
      g: () => qY,
      h: () => lY
    });
    const lY = "Plugin|RankBenefits|Popup",
      HY = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      vY = 32,
      qY = 4e3,
      BY = 200;

    function VY(YY) {
      if ("object" !== typeof YY || null === YY) return null;
      const {
        benefit: QY,
        titleKey: bY,
        textKey: lY,
        params: qY,
        lapsed: VY,
        textKeyNoPurchase: yY,
        details: pY,
        noteKey: ZY,
        onlyWhereSold: fY,
        limitLine: CY
      } = YY;
      if (oY = QY, !HY.includes(oY) || "string" !== typeof bY || "string" !== typeof lY || "boolean" !== typeof VY) return null;
      var oY;
      const FY = {};
      if ("object" === typeof qY && null !== qY)
        for (const [HY, vY] of Object.entries(qY)) "string" !== typeof vY && "number" !== typeof vY || (FY[HY] = vY);
      const xY = Array.isArray(pY) ? pY.filter((YY => "string" === typeof YY)).slice(0, vY) : [];
      return {
        benefit: QY,
        titleKey: bY,
        textKey: lY,
        params: FY,
        lapsed: VY,
        ..."string" === typeof yY ? {
          textKeyNoPurchase: yY
        } : {},
        ...xY.length > 0 ? {
          details: xY
        } : {},
        ..."string" === typeof ZY ? {
          noteKey: ZY
        } : {},
        ...!0 === fY ? {
          onlyWhereSold: fY
        } : {},
        ..."string" === typeof CY && "" !== CY ? {
          limitLine: CY.slice(0, BY)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);