export const id = 708;
export const ids = [708];
export const modules = {
  67226: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      WorldCodeAiNotEnoughGems: () => Ks
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(4095),
      Xs = xs(1774),
      rs = xs(1644),
      Es = xs(3808),
      qs = (xs(67224), xs(1518));
    const Ns = "\0";

    function Ks(ss) {
      let {
        gems: ds,
        onCancel: xs,
        onGetGems: fs
      } = ss;
      const {
        t: Ks
      } = (0, Gs.I)(), ws = (0, Ys.usePremiumCurrencyBalance)(), Ls = Ks("superBotXdTopUp:notEnoughCost", {
        cost: `${Ns}cost${Ns}`,
        balance: `${Ns}balance${Ns}`
      });
      return (0, qs.jsx)(rs.h, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, qs.jsx)(qs.Fragment, {
          children: Ls.split(Ns).map(((ss, xs) => xs % 2 === 0 ? ss : (0, qs.jsx)(Es.c, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ss ? ds : ws
          }, ss)))
        }),
        footer: (0, qs.jsxs)("div", {
          className: Bs()("WorldCodeAiNotEnoughGemsButtons", null === fs && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === fs && (0, qs.jsx)(Xs.e, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: xs,
            children: Ks("general:ok")
          }), null !== fs && (0, qs.jsxs)(qs.Fragment, {
            children: [(0, qs.jsx)(Xs.Q, {
              padBack: !0,
              onClick: xs,
              children: Ks("general:cancel")
            }), (0, qs.jsx)(Xs.l, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: fs,
              children: (0, qs.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, qs.jsx)(Es.e, {}), " ", Ks("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67224: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);