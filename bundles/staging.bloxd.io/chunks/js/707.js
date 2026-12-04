export const id = 707;
export const ids = [707];
export const modules = {
  67082: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      WorldCodeAiNotEnoughGems: () => kF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(4029),
      iF = IF(1714),
      bF = IF(1598),
      oF = IF(3722),
      rF = (IF(67079), IF(1490));
    const GF = "\0";

    function kF(FF) {
      let {
        gems: cF,
        onCancel: IF,
        onGetGems: KF
      } = FF;
      const {
        t: kF
      } = (0, AF.F)(), QF = (0, uF.usePremiumCurrencyBalance)(), YF = kF("superBotXdTopUp:notEnoughCost", {
        cost: `${GF}cost${GF}`,
        balance: `${GF}balance${GF}`
      });
      return (0, rF.jsx)(bF.f, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, rF.jsx)(rF.Fragment, {
          children: YF.split(GF).map(((FF, IF) => IF % 2 === 0 ? FF : (0, rF.jsx)(oF.e, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === FF ? cF : QF
          }, FF)))
        }),
        footer: (0, rF.jsxs)("div", {
          className: sF()("WorldCodeAiNotEnoughGemsButtons", null === KF && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === KF && (0, rF.jsx)(iF.e, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: IF,
            children: kF("general:ok")
          }), null !== KF && (0, rF.jsxs)(rF.Fragment, {
            children: [(0, rF.jsx)(iF.J, {
              padBack: !0,
              onClick: IF,
              children: kF("general:cancel")
            }), (0, rF.jsx)(iF.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: KF,
              children: (0, rF.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, rF.jsx)(oF.h, {}), " ", kF("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67079: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);