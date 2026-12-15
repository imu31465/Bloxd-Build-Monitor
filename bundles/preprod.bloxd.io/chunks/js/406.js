export const id = 406;
export const ids = [406];
export const modules = {
  67035: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      WorldCodeAiNotEnoughGems: () => tD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1447),
      xD = FD(2326),
      dD = FD(1862),
      uD = FD(1755),
      pD = FD(2449),
      zD = (FD(67030), FD(1349));
    const jD = "\0";

    function tD(DD) {
      let {
        gems: JD,
        onCancel: FD,
        onGetGems: kD
      } = DD;
      const {
        t: tD
      } = (0, UD.I)(), eD = (0, xD.usePremiumCurrencyBalance)(), yD = tD("superBotXdTopUp:notEnoughCost", {
        cost: `${jD}cost${jD}`,
        balance: `${jD}balance${jD}`
      });
      return (0, zD.jsx)(uD.g, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, zD.jsx)(zD.Fragment, {
          children: yD.split(jD).map(((DD, FD) => FD % 2 === 0 ? DD : (0, zD.jsx)(pD.d, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === DD ? JD : eD
          }, DD)))
        }),
        footer: (0, zD.jsxs)("div", {
          className: sD()("WorldCodeAiNotEnoughGemsButtons", null === kD && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === kD && (0, zD.jsx)(dD.h, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: FD,
            children: tD("general:ok")
          }), null !== kD && (0, zD.jsxs)(zD.Fragment, {
            children: [(0, zD.jsx)(dD.S, {
              padBack: !0,
              onClick: FD,
              children: tD("general:cancel")
            }), (0, zD.jsx)(dD.q, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: kD,
              children: (0, zD.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, zD.jsx)(pD.f, {}), " ", tD("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67030: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);