export const id = 409;
export const ids = [409];
export const modules = {
  67212: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      WorldCodeAiNotEnoughGems: () => AU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1527),
      pU = eU(4702),
      KU = eU(1979),
      TU = eU(1858),
      wU = eU(4297),
      qU = (eU(67208), eU(1435));
    const uU = "\0";

    function AU(UU) {
      let {
        gems: jU,
        onCancel: eU,
        onGetGems: nU
      } = UU;
      const {
        t: AU
      } = (0, OU.P)(), lU = (0, pU.usePremiumCurrencyBalance)(), JU = AU("superBotXdTopUp:notEnoughCost", {
        cost: `${uU}cost${uU}`,
        balance: `${uU}balance${uU}`
      });
      return (0, qU.jsx)(TU.n, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, qU.jsx)(qU.Fragment, {
          children: JU.split(uU).map(((UU, eU) => eU % 2 === 0 ? UU : (0, qU.jsx)(wU.f, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === UU ? jU : lU
          }, UU)))
        }),
        footer: (0, qU.jsxs)("div", {
          className: FU()("WorldCodeAiNotEnoughGemsButtons", null === nU && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === nU && (0, qU.jsx)(KU.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: eU,
            children: AU("general:ok")
          }), null !== nU && (0, qU.jsxs)(qU.Fragment, {
            children: [(0, qU.jsx)(KU.T, {
              padBack: !0,
              onClick: eU,
              children: AU("general:cancel")
            }), (0, qU.jsx)(KU.o, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: nU,
              children: (0, qU.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, qU.jsx)(wU.h, {}), " ", AU("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67208: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);