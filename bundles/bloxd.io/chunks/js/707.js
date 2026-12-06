export const id = 707;
export const ids = [707];
export const modules = {
  67202: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      WorldCodeAiNotEnoughGems: () => Ds
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(4117),
      Os = ts(1766),
      zs = ts(1645),
      hs = ts(3790),
      ps = (ts(67200), ts(1516));
    const xs = "\0";

    function Ds(ss) {
      let {
        gems: Cs,
        onCancel: ts,
        onGetGems: ks
      } = ss;
      const {
        t: Ds
      } = (0, Es.F)(), qs = (0, Ps.usePremiumCurrencyBalance)(), fs = Ds("superBotXdTopUp:notEnoughCost", {
        cost: `${xs}cost${xs}`,
        balance: `${xs}balance${xs}`
      });
      return (0, ps.jsx)(zs.g, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, ps.jsx)(ps.Fragment, {
          children: fs.split(xs).map(((ss, ts) => ts % 2 === 0 ? ss : (0, ps.jsx)(hs.b, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ss ? Cs : qs
          }, ss)))
        }),
        footer: (0, ps.jsxs)("div", {
          className: os()("WorldCodeAiNotEnoughGemsButtons", null === ks && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === ks && (0, ps.jsx)(Os.c, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: ts,
            children: Ds("general:ok")
          }), null !== ks && (0, ps.jsxs)(ps.Fragment, {
            children: [(0, ps.jsx)(Os.H, {
              padBack: !0,
              onClick: ts,
              children: Ds("general:cancel")
            }), (0, ps.jsx)(Os.h, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: ks,
              children: (0, ps.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, ps.jsx)(hs.c, {}), " ", Ds("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67200: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);