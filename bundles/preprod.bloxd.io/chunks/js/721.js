export const id = 721;
export const ids = [721];
export const modules = {
  68468: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      WorldCodeAiNotEnoughGems: () => Tt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(4269),
      Ut = ht(1762),
      Gt = ht(1640),
      et = ht(3907),
      kt = (ht(68465), ht(1504));
    const mt = "\0";

    function Tt(tt) {
      let {
        gems: pt,
        onCancel: ht,
        onGetGems: Lt
      } = tt;
      const {
        t: Tt
      } = (0, At.A)(), Ot = (0, bt.usePremiumCurrencyBalance)(), rt = Tt("superBotXdTopUp:notEnoughCost", {
        cost: `${mt}cost${mt}`,
        balance: `${mt}balance${mt}`
      });
      return (0, kt.jsx)(Gt.k, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, kt.jsx)(kt.Fragment, {
          children: rt.split(mt).map(((tt, ht) => ht % 2 === 0 ? tt : (0, kt.jsx)(et.b, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === tt ? pt : Ot
          }, tt)))
        }),
        footer: (0, kt.jsxs)("div", {
          className: Rt()("WorldCodeAiNotEnoughGemsButtons", null === Lt && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Lt && (0, kt.jsx)(Ut.e, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: ht,
            children: Tt("general:ok")
          }), null !== Lt && (0, kt.jsxs)(kt.Fragment, {
            children: [(0, kt.jsx)(Ut.J, {
              padBack: !0,
              onClick: ht,
              children: Tt("general:cancel")
            }), (0, kt.jsx)(Ut.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Lt,
              children: (0, kt.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, kt.jsx)(et.f, {}), " ", Tt("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  68465: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);