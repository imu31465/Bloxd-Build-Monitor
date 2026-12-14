export const id = 379;
export const ids = [379];
export const modules = {
  64870: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      WorldCodeAiNotEnoughGems: () => mT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1414),
      xT = NT(4393),
      YT = NT(1828),
      GT = NT(1725),
      oT = NT(4044),
      VT = (NT(64867), NT(1513));
    const hT = "\0";

    function mT(TT) {
      let {
        gems: wT,
        onCancel: NT,
        onGetGems: dT
      } = TT;
      const {
        t: mT
      } = (0, rT.G)(), WT = (0, xT.usePremiumCurrencyBalance)(), BT = mT("superBotXdTopUp:notEnoughCost", {
        cost: `${hT}cost${hT}`,
        balance: `${hT}balance${hT}`
      });
      return (0, VT.jsx)(GT.g, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, VT.jsx)(VT.Fragment, {
          children: BT.split(hT).map(((TT, NT) => NT % 2 === 0 ? TT : (0, VT.jsx)(oT.d, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === TT ? wT : WT
          }, TT)))
        }),
        footer: (0, VT.jsxs)("div", {
          className: yT()("WorldCodeAiNotEnoughGemsButtons", null === dT && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === dT && (0, VT.jsx)(YT.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: NT,
            children: mT("general:ok")
          }), null !== dT && (0, VT.jsxs)(VT.Fragment, {
            children: [(0, VT.jsx)(YT.Q, {
              padBack: !0,
              onClick: NT,
              children: mT("general:cancel")
            }), (0, VT.jsx)(YT.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: dT,
              children: (0, VT.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, VT.jsx)(oT.e, {}), " ", mT("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  64867: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);