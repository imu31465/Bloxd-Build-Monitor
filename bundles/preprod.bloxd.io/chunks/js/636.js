export const id = 636;
export const ids = [636];
export const modules = {
  54890: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      openRankBenefitPopup: () => YF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(51),
      WF = pF(619),
      tF = pF(1781),
      KF = pF(3414),
      zF = pF(3143),
      CF = pF(1314),
      qF = pF(1571),
      gF = pF(1579),
      iF = pF(3492),
      lF = pF(1665),
      sF = pF(1247),
      ZF = pF(36102),
      yF = pF(36063),
      JF = pF(2301),
      RF = pF(3160),
      DF = pF(1429);
    let hF = !1;
    const bF = 4;

    function OF(FF) {
      var jF, pF;
      let {
        popup: HF,
        closePopup: qF
      } = FF;
      const {
        t: hF
      } = (0, CF.C)(), {
        userContext: OF
      } = (0, sF.c)(), YF = (0, yF.g)(), XF = OF.getPlayerRanks().includes(WF.h.rank), QF = (0, vF.useRef)(XF), [mF, IF] = (0, vF.useState)(zF.subscriptionsSold), MF = YF && (0, zF.subscriptionsSold)() && mF, TF = null !== (jF = HF.noteKey) && void 0 !== jF ? jF : YF ? function(FF) {
        return "homes" !== FF.benefit ? null : "rankBenefit:homeLockedTitle" === FF.titleKey ? "rankBenefit:homeLockedHint" : FF.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(HF) : null, LF = YF && (0, tF.f)(WF.h.id, Date.now()), xF = YF ? MF || !LF ? "cancel" : "content" : "confirm";
      return (0, vF.useEffect)((() => {
        XF && !QF.current && qF(), QF.current = XF
      }), [XF, qF]), (0, DF.jsxs)(gF.f, {
        className: "RankBenefitPopup",
        title: HF.titleKey,
        subtitle: YF ? HF.textKey : null !== (pF = HF.textKeyNoPurchase) && void 0 !== pF ? pF : HF.textKey,
        textOpts: {
          title: HF.params,
          subtitle: HF.params
        },
        confirm: YF ? void 0 : {
          text: "general:ok",
          onClick: qF
        },
        padStartsOn: xF,
        cancel: YF ? {
          text: "rankBenefit:notNow",
          onClick: qF
        } : void 0,
        children: [(0, DF.jsx)(JF.e, {
          className: "RankBenefitPopupLogo"
        }), HF.details && (0, DF.jsx)("ul", {
          className: oF()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: HF.details.length > bF
          }),
          children: HF.details.map((FF => (0, DF.jsx)("li", {
            children: FF
          }, FF)))
        }), TF && (0, DF.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: hF(TF, HF.params)
        }), YF && (0, DF.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, DF.jsx)(ZF.e, {
            onOfferedChange: IF,
            labelKey: HF.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0
          }), LF && (0, DF.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, DF.jsxs)(lF.q, {
              padDefaultFocus: "content" === xF,
              touchPressOn: "pointerup",
              onClick: () => {
                qF(), (0, RF.o)(HF.benefit, "rankBenefitPopup")
              },
              children: [(0, DF.jsx)("span", {
                className: "StoreCtaLabel",
                children: hF("store:buyDays", {
                  days: KF.p.product.days
                })
              }), (0, DF.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, DF.jsx)(iF.c, {
                  amount: KF.p.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function YF(FF) {
      if (hF || FF.onlyWhereSold && !(0, yF.c)()) return;
      hF = !0;
      qF.NotificationProvider.showCustomPopup({
        body: jF => (0, DF.jsx)(OF, {
          popup: FF,
          closePopup: jF
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        hF = !1
      }))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);