export const id = 412;
export const ids = [412];
export const modules = {
  67014: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      WorldCodeAiNotEnoughGems: () => ew
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1527),
      jw = Uw(4670),
      pw = Uw(1943),
      ow = Uw(1817),
      Lw = Uw(4297),
      Kw = (Uw(67011), Uw(1428));
    const tw = "\0";

    function ew(ww) {
      let {
        gems: Pw,
        onCancel: Uw,
        onGetGems: Fw
      } = ww;
      const {
        t: ew
      } = (0, uw.F)(), Qw = (0, jw.usePremiumCurrencyBalance)(), hw = ew("superBotXdTopUp:notEnoughCost", {
        cost: `${tw}cost${tw}`,
        balance: `${tw}balance${tw}`
      });
      return (0, Kw.jsx)(ow.g, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Kw.jsx)(Kw.Fragment, {
          children: hw.split(tw).map(((ww, Uw) => Uw % 2 === 0 ? ww : (0, Kw.jsx)(Lw.e, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ww ? Pw : Qw
          }, ww)))
        }),
        footer: (0, Kw.jsxs)("div", {
          className: Dw()("WorldCodeAiNotEnoughGemsButtons", null === Fw && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Fw && (0, Kw.jsx)(pw.g, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Uw,
            children: ew("general:ok")
          }), null !== Fw && (0, Kw.jsxs)(Kw.Fragment, {
            children: [(0, Kw.jsx)(pw.P, {
              padBack: !0,
              onClick: Uw,
              children: ew("general:cancel")
            }), (0, Kw.jsx)(pw.n, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Fw,
              children: (0, Kw.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Kw.jsx)(Lw.i, {}), " ", ew("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67011: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);