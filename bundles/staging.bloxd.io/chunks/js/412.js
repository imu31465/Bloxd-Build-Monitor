export const id = 412;
export const ids = [412];
export const modules = {
  66613: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      WorldCodeAiNotEnoughGems: () => Re
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1535),
      Ye = Ne(4620),
      te = Ne(1974),
      le = Ne(1838),
      se = Ne(4217),
      Qe = (Ne(66610), Ne(1411));
    const xe = "\0";

    function Re(ee) {
      let {
        gems: Pe,
        onCancel: Ne,
        onGetGems: Me
      } = ee;
      const {
        t: Re
      } = (0, ye.D)(), Le = (0, Ye.usePremiumCurrencyBalance)(), me = Re("superBotXdTopUp:notEnoughCost", {
        cost: `${xe}cost${xe}`,
        balance: `${xe}balance${xe}`
      });
      return (0, Qe.jsx)(le.m, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Qe.jsx)(Qe.Fragment, {
          children: me.split(xe).map(((ee, Ne) => Ne % 2 === 0 ? ee : (0, Qe.jsx)(se.d, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ee ? Pe : Le
          }, ee)))
        }),
        footer: (0, Qe.jsxs)("div", {
          className: qe()("WorldCodeAiNotEnoughGemsButtons", null === Me && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Me && (0, Qe.jsx)(te.e, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Ne,
            children: Re("general:ok")
          }), null !== Me && (0, Qe.jsxs)(Qe.Fragment, {
            children: [(0, Qe.jsx)(te.R, {
              padBack: !0,
              onClick: Ne,
              children: Re("general:cancel")
            }), (0, Qe.jsx)(te.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Me,
              children: (0, Qe.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Qe.jsx)(se.h, {}), " ", Re("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66610: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);