export const id = 715;
export const ids = [715];
export const modules = {
  68091: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      WorldCodeAiNotEnoughGems: () => wb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(4155),
      rb = Qb(1811),
      fb = Qb(1702),
      mb = Qb(3785),
      Ab = (Qb(68084), Qb(1569));
    const Fb = "\0";

    function wb(bb) {
      let {
        gems: Lb,
        onCancel: Qb,
        onGetGems: Yb
      } = bb;
      const {
        t: wb
      } = (0, Hb.F)(), Xb = (0, Sb.usePremiumCurrencyBalance)(), Gb = wb("superBotXdTopUp:notEnoughCost", {
        cost: `${Fb}cost${Fb}`,
        balance: `${Fb}balance${Fb}`
      });
      return (0, Ab.jsx)(fb.g, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Ab.jsx)(Ab.Fragment, {
          children: Gb.split(Fb).map(((bb, Qb) => Qb % 2 === 0 ? bb : (0, Ab.jsx)(mb.d, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === bb ? Lb : Xb
          }, bb)))
        }),
        footer: (0, Ab.jsxs)("div", {
          className: Vb()("WorldCodeAiNotEnoughGemsButtons", null === Yb && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Yb && (0, Ab.jsx)(rb.e, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Qb,
            children: wb("general:ok")
          }), null !== Yb && (0, Ab.jsxs)(Ab.Fragment, {
            children: [(0, Ab.jsx)(rb.S, {
              padBack: !0,
              onClick: Qb,
              children: wb("general:cancel")
            }), (0, Ab.jsx)(rb.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Yb,
              children: (0, Ab.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Ab.jsx)(mb.h, {}), " ", wb("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  68084: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);