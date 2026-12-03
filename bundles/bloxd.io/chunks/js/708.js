export const id = 708;
export const ids = [708];
export const modules = {
  67356: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      WorldCodeAiNotEnoughGems: () => WU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(4157),
      nU = FU(1796),
      NU = FU(1670),
      dU = FU(3826),
      AU = (FU(67348), FU(1548));
    const oU = "\0";

    function WU(UU) {
      let {
        gems: uU,
        onCancel: FU,
        onGetGems: tU
      } = UU;
      const {
        t: WU
      } = (0, gU.C)(), KU = (0, pU.usePremiumCurrencyBalance)(), xU = WU("superBotXdTopUp:notEnoughCost", {
        cost: `${oU}cost${oU}`,
        balance: `${oU}balance${oU}`
      });
      return (0, AU.jsx)(NU.j, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, AU.jsx)(AU.Fragment, {
          children: xU.split(oU).map(((UU, FU) => FU % 2 === 0 ? UU : (0, AU.jsx)(dU.d, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === UU ? uU : KU
          }, UU)))
        }),
        footer: (0, AU.jsxs)("div", {
          className: aU()("WorldCodeAiNotEnoughGemsButtons", null === tU && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === tU && (0, AU.jsx)(nU.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: FU,
            children: WU("general:ok")
          }), null !== tU && (0, AU.jsxs)(AU.Fragment, {
            children: [(0, AU.jsx)(nU.W, {
              padBack: !0,
              onClick: FU,
              children: WU("general:cancel")
            }), (0, AU.jsx)(nU.r, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: tU,
              children: (0, AU.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, AU.jsx)(dU.h, {}), " ", WU("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67348: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);