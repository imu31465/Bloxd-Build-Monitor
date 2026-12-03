export const id = 708;
export const ids = [708];
export const modules = {
  67113: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      WorldCodeAiNotEnoughGems: () => cI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(4117),
      gI = sI(1829),
      MI = sI(1710),
      OI = sI(3807),
      lI = (sI(67111), sI(1575));
    const AI = "\0";

    function cI(II) {
      let {
        gems: RI,
        onCancel: sI,
        onGetGems: WI
      } = II;
      const {
        t: cI
      } = (0, TI.H)(), zI = (0, eI.usePremiumCurrencyBalance)(), JI = cI("superBotXdTopUp:notEnoughCost", {
        cost: `${AI}cost${AI}`,
        balance: `${AI}balance${AI}`
      });
      return (0, lI.jsx)(MI.k, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, lI.jsx)(lI.Fragment, {
          children: JI.split(AI).map(((II, sI) => sI % 2 === 0 ? II : (0, lI.jsx)(OI.c, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === II ? RI : zI
          }, II)))
        }),
        footer: (0, lI.jsxs)("div", {
          className: QI()("WorldCodeAiNotEnoughGemsButtons", null === WI && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === WI && (0, lI.jsx)(gI.g, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: sI,
            children: cI("general:ok")
          }), null !== WI && (0, lI.jsxs)(lI.Fragment, {
            children: [(0, lI.jsx)(gI.R, {
              padBack: !0,
              onClick: sI,
              children: cI("general:cancel")
            }), (0, lI.jsx)(gI.s, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: WI,
              children: (0, lI.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, lI.jsx)(OI.e, {}), " ", cI("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67111: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);