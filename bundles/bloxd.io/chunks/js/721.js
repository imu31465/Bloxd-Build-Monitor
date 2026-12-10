export const id = 721;
export const ids = [721];
export const modules = {
  68278: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      WorldCodeAiNotEnoughGems: () => Ps
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(4230),
      Ks = Gs(1733),
      bs = Gs(1622),
      os = Gs(3850),
      Zs = (Gs(68272), Gs(1481));
    const Us = "\0";

    function Ps(ss) {
      let {
        gems: ws,
        onCancel: Gs,
        onGetGems: us
      } = ss;
      const {
        t: Ps
      } = (0, cs.B)(), xs = (0, Es.usePremiumCurrencyBalance)(), qs = Ps("superBotXdTopUp:notEnoughCost", {
        cost: `${Us}cost${Us}`,
        balance: `${Us}balance${Us}`
      });
      return (0, Zs.jsx)(bs.g, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Zs.jsx)(Zs.Fragment, {
          children: qs.split(Us).map(((ss, Gs) => Gs % 2 === 0 ? ss : (0, Zs.jsx)(os.d, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ss ? ws : xs
          }, ss)))
        }),
        footer: (0, Zs.jsxs)("div", {
          className: ns()("WorldCodeAiNotEnoughGemsButtons", null === us && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === us && (0, Zs.jsx)(Ks.h, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Gs,
            children: Ps("general:ok")
          }), null !== us && (0, Zs.jsxs)(Zs.Fragment, {
            children: [(0, Zs.jsx)(Ks.X, {
              padBack: !0,
              onClick: Gs,
              children: Ps("general:cancel")
            }), (0, Zs.jsx)(Ks.q, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: us,
              children: (0, Zs.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Zs.jsx)(os.e, {}), " ", Ps("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  68272: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);