export const id = 409;
export const ids = [409];
export const modules = {
  67196: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      WorldCodeAiNotEnoughGems: () => gO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1489),
      IO = MO(4571),
      uO = MO(1940),
      kO = MO(1809),
      aO = MO(4203),
      QO = (MO(67189), MO(1386));
    const LO = "\0";

    function gO(OO) {
      let {
        gems: DO,
        onCancel: MO,
        onGetGems: TO
      } = OO;
      const {
        t: gO
      } = (0, HO.E)(), zO = (0, IO.usePremiumCurrencyBalance)(), EO = gO("superBotXdTopUp:notEnoughCost", {
        cost: `${LO}cost${LO}`,
        balance: `${LO}balance${LO}`
      });
      return (0, QO.jsx)(kO.h, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, QO.jsx)(QO.Fragment, {
          children: EO.split(LO).map(((OO, MO) => MO % 2 === 0 ? OO : (0, QO.jsx)(aO.j, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === OO ? DO : zO
          }, OO)))
        }),
        footer: (0, QO.jsxs)("div", {
          className: SO()("WorldCodeAiNotEnoughGemsButtons", null === TO && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === TO && (0, QO.jsx)(uO.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: MO,
            children: gO("general:ok")
          }), null !== TO && (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsx)(uO.R, {
              padBack: !0,
              onClick: MO,
              children: gO("general:cancel")
            }), (0, QO.jsx)(uO.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: TO,
              children: (0, QO.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, QO.jsx)(aO.k, {}), " ", gO("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67189: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);