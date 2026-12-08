export const id = 717;
export const ids = [717];
export const modules = {
  68285: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      WorldCodeAiNotEnoughGems: () => jP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(4214),
      GP = RP(1784),
      lP = RP(1664),
      wP = RP(3825),
      IP = (RP(68282), RP(1536));
    const gP = "\0";

    function jP(PP) {
      let {
        gems: JP,
        onCancel: RP,
        onGetGems: AP
      } = PP;
      const {
        t: jP
      } = (0, sP.A)(), vP = (0, SP.usePremiumCurrencyBalance)(), yP = jP("superBotXdTopUp:notEnoughCost", {
        cost: `${gP}cost${gP}`,
        balance: `${gP}balance${gP}`
      });
      return (0, IP.jsx)(lP.j, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, IP.jsx)(IP.Fragment, {
          children: yP.split(gP).map(((PP, RP) => RP % 2 === 0 ? PP : (0, IP.jsx)(wP.c, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === PP ? JP : vP
          }, PP)))
        }),
        footer: (0, IP.jsxs)("div", {
          className: fP()("WorldCodeAiNotEnoughGemsButtons", null === AP && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === AP && (0, IP.jsx)(GP.c, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: RP,
            children: jP("general:ok")
          }), null !== AP && (0, IP.jsxs)(IP.Fragment, {
            children: [(0, IP.jsx)(GP.J, {
              padBack: !0,
              onClick: RP,
              children: jP("general:cancel")
            }), (0, IP.jsx)(GP.j, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: AP,
              children: (0, IP.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, IP.jsx)(wP.g, {}), " ", jP("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  68282: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);