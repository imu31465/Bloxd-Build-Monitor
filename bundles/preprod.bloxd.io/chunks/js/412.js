export const id = 412;
export const ids = [412];
export const modules = {
  67522: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      WorldCodeAiNotEnoughGems: () => kI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1566),
      EI = iI(4752),
      gI = iI(2008),
      wI = iI(1866),
      MI = iI(4334),
      uI = (iI(67515), iI(1453));
    const xI = "\0";

    function kI(II) {
      let {
        gems: JI,
        onCancel: iI,
        onGetGems: pI
      } = II;
      const {
        t: kI
      } = (0, mI.D)(), eI = (0, EI.usePremiumCurrencyBalance)(), PI = kI("superBotXdTopUp:notEnoughCost", {
        cost: `${xI}cost${xI}`,
        balance: `${xI}balance${xI}`
      });
      return (0, uI.jsx)(wI.f, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, uI.jsx)(uI.Fragment, {
          children: PI.split(xI).map(((II, iI) => iI % 2 === 0 ? II : (0, uI.jsx)(MI.b, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === II ? JI : eI
          }, II)))
        }),
        footer: (0, uI.jsxs)("div", {
          className: rI()("WorldCodeAiNotEnoughGemsButtons", null === pI && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === pI && (0, uI.jsx)(gI.g, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: iI,
            children: kI("general:ok")
          }), null !== pI && (0, uI.jsxs)(uI.Fragment, {
            children: [(0, uI.jsx)(gI.Q, {
              padBack: !0,
              onClick: iI,
              children: kI("general:cancel")
            }), (0, uI.jsx)(gI.p, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: pI,
              children: (0, uI.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, uI.jsx)(MI.f, {}), " ", kI("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67515: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);