export const id = 365;
export const ids = [365];
export const modules = {
  64668: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      WorldCodeAiNotEnoughGems: () => Sr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(4276),
      dr = or(1733),
      Rr = or(1613),
      gr = or(3894),
      Xr = (or(64662), or(1425));
    const nr = "\0";

    function Sr(rr) {
      let {
        gems: Wr,
        onCancel: or,
        onGetGems: mr
      } = rr;
      const {
        t: Sr
      } = (0, Vr.v)(), Er = (0, Zr.usePremiumCurrencyBalance)(), Br = Sr("superBotXdTopUp:notEnoughCost", {
        cost: `${nr}cost${nr}`,
        balance: `${nr}balance${nr}`
      });
      return (0, Xr.jsx)(Rr.j, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Xr.jsx)(Xr.Fragment, {
          children: Br.split(nr).map(((rr, or) => or % 2 === 0 ? rr : (0, Xr.jsx)(gr.e, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === rr ? Wr : Er
          }, rr)))
        }),
        footer: (0, Xr.jsxs)("div", {
          className: xr()("WorldCodeAiNotEnoughGemsButtons", null === mr && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === mr && (0, Xr.jsx)(dr.e, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: or,
            children: Sr("general:ok")
          }), null !== mr && (0, Xr.jsxs)(Xr.Fragment, {
            children: [(0, Xr.jsx)(dr.T, {
              padBack: !0,
              onClick: or,
              children: Sr("general:cancel")
            }), (0, Xr.jsx)(dr.n, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: mr,
              children: (0, Xr.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Xr.jsx)(gr.f, {}), " ", Sr("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  64662: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);