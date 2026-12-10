export const id = 365;
export const ids = [365];
export const modules = {
  64861: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      WorldCodeAiNotEnoughGems: () => zf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(4294),
      Ef = If(1768),
      af = If(1645),
      df = If(3920),
      sf = (If(64858), If(1474));
    const Df = "\0";

    function zf(ff) {
      let {
        gems: tf,
        onCancel: If,
        onGetGems: bf
      } = ff;
      const {
        t: zf
      } = (0, Lf.B)(), uf = (0, nf.usePremiumCurrencyBalance)(), Xf = zf("superBotXdTopUp:notEnoughCost", {
        cost: `${Df}cost${Df}`,
        balance: `${Df}balance${Df}`
      });
      return (0, sf.jsx)(af.j, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, sf.jsx)(sf.Fragment, {
          children: Xf.split(Df).map(((ff, If) => If % 2 === 0 ? ff : (0, sf.jsx)(df.b, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ff ? tf : uf
          }, ff)))
        }),
        footer: (0, sf.jsxs)("div", {
          className: ef()("WorldCodeAiNotEnoughGemsButtons", null === bf && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === bf && (0, sf.jsx)(Ef.i, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: If,
            children: zf("general:ok")
          }), null !== bf && (0, sf.jsxs)(sf.Fragment, {
            children: [(0, sf.jsx)(Ef.V, {
              padBack: !0,
              onClick: If,
              children: zf("general:cancel")
            }), (0, sf.jsx)(Ef.q, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: bf,
              children: (0, sf.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, sf.jsx)(df.c, {}), " ", zf("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  64858: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);