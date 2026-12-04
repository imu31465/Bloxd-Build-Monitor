export const id = 707;
export const ids = [707];
export const modules = {
  67330: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      WorldCodeAiNotEnoughGems: () => ds
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(4068),
      gs = qs(1785),
      vs = qs(1673),
      Fs = qs(3769),
      zs = (qs(67328), qs(1552));
    const Xs = "\0";

    function ds(ss) {
      let {
        gems: Ms,
        onCancel: qs,
        onGetGems: Ps
      } = ss;
      const {
        t: ds
      } = (0, Ys.H)(), os = (0, bs.usePremiumCurrencyBalance)(), Bs = ds("superBotXdTopUp:notEnoughCost", {
        cost: `${Xs}cost${Xs}`,
        balance: `${Xs}balance${Xs}`
      });
      return (0, zs.jsx)(vs.i, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, zs.jsx)(zs.Fragment, {
          children: Bs.split(Xs).map(((ss, qs) => qs % 2 === 0 ? ss : (0, zs.jsx)(Fs.e, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ss ? Ms : os
          }, ss)))
        }),
        footer: (0, zs.jsxs)("div", {
          className: as()("WorldCodeAiNotEnoughGemsButtons", null === Ps && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Ps && (0, zs.jsx)(gs.c, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: qs,
            children: ds("general:ok")
          }), null !== Ps && (0, zs.jsxs)(zs.Fragment, {
            children: [(0, zs.jsx)(gs.J, {
              padBack: !0,
              onClick: qs,
              children: ds("general:cancel")
            }), (0, zs.jsx)(gs.j, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Ps,
              children: (0, zs.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, zs.jsx)(Fs.h, {}), " ", ds("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67328: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);