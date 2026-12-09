export const id = 717;
export const ids = [717];
export const modules = {
  68211: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      WorldCodeAiNotEnoughGems: () => ie
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(4205),
      ne = je(1768),
      Ye = je(1645),
      re = je(3838),
      oe = (je(68208), je(1515));
    const Ke = "\0";

    function ie(ee) {
      let {
        gems: Qe,
        onCancel: je,
        onGetGems: le
      } = ee;
      const {
        t: ie
      } = (0, ae.F)(), Ae = (0, Re.usePremiumCurrencyBalance)(), we = ie("superBotXdTopUp:notEnoughCost", {
        cost: `${Ke}cost${Ke}`,
        balance: `${Ke}balance${Ke}`
      });
      return (0, oe.jsx)(Ye.i, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, oe.jsx)(oe.Fragment, {
          children: we.split(Ke).map(((ee, je) => je % 2 === 0 ? ee : (0, oe.jsx)(re.e, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ee ? Qe : Ae
          }, ee)))
        }),
        footer: (0, oe.jsxs)("div", {
          className: Me()("WorldCodeAiNotEnoughGemsButtons", null === le && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === le && (0, oe.jsx)(ne.i, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: je,
            children: ie("general:ok")
          }), null !== le && (0, oe.jsxs)(oe.Fragment, {
            children: [(0, oe.jsx)(ne.T, {
              padBack: !0,
              onClick: je,
              children: ie("general:cancel")
            }), (0, oe.jsx)(ne.t, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: le,
              children: (0, oe.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, oe.jsx)(re.i, {}), " ", ie("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  68208: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);