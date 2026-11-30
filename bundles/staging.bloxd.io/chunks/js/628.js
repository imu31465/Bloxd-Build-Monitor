export const id = 628;
export const ids = [628];
export const modules = {
  54594: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      openRankBenefitPopup: () => yC
    });
    var oC = lC(81),
      aC = lC(673),
      PC = lC(3200),
      AC = lC(1607),
      KC = lC(1615),
      LC = lC(1228),
      vC = lC(35894),
      bC = lC(35848),
      cC = lC(3221),
      hC = lC(3306),
      kC = lC(1431);
    let QC = !1;

    function rC(CC) {
      var DC;
      let {
        popup: lC,
        closePopup: AC
      } = CC;
      const {
        userContext: QC
      } = (0, LC.b)(), rC = (0, bC.d)(), yC = QC.getPlayerRanks().includes(aC.e.rank), iC = (0, oC.useRef)(yC), [XC, RC] = (0, oC.useState)(PC.subscriptionsSold), EC = rC && (0, PC.subscriptionsSold)() && XC, xC = {
        text: "rankBenefit:buyHyperRank",
        onClick: () => {
          AC(), (0, hC.m)(lC.benefit, "rankBenefitPopup")
        }
      };
      return (0, oC.useEffect)((() => {
        yC && !iC.current && AC(), iC.current = yC
      }), [yC, AC]), (0, kC.jsxs)(KC.h, {
        className: "RankBenefitPopup",
        title: lC.titleKey,
        subtitle: rC ? lC.textKey : null !== (DC = lC.textKeyNoPurchase) && void 0 !== DC ? DC : lC.textKey,
        textOpts: {
          title: lC.params,
          subtitle: lC.params
        },
        secondary: EC ? xC : void 0,
        confirm: rC ? EC ? void 0 : xC : {
          text: "general:ok",
          onClick: AC
        },
        padStartsOn: EC ? "cancel" : "confirm",
        cancel: rC ? {
          text: "rankBenefit:notNow",
          onClick: AC
        } : void 0,
        children: [(0, kC.jsx)(cC.b, {
          className: "RankBenefitPopupLogo"
        }), lC.details && (0, kC.jsx)("ul", {
          className: "RankBenefitPopupDetails",
          children: lC.details.map((CC => (0, kC.jsx)("li", {
            children: CC
          }, CC)))
        }), rC && (0, kC.jsx)("div", {
          className: "RankBenefitPopupSubscribe",
          children: (0, kC.jsx)(vC.e, {
            onOfferedChange: RC,
            labelKey: lC.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue"
          })
        })]
      })
    }

    function yC(CC) {
      if (QC || CC.onlyWhereSold && !(0, bC.b)()) return;
      QC = !0;
      AC.NotificationProvider.showCustomPopup({
        body: DC => (0, kC.jsx)(rC, {
          popup: CC,
          closePopup: DC
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        QC = !1
      }))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);