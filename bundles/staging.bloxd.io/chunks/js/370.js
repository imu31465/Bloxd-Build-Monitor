export const id = 370;
export const ids = [370];
export const modules = {
  64868: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      WorldCodeAiNotEnoughGems: () => hx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(4353),
      ox = Hx(1772),
      fx = Hx(1667),
      cx = Hx(3992),
      Tx = (Hx(64862), Hx(1482));
    const px = "\0";

    function hx(xx) {
      let {
        gems: Ex,
        onCancel: Hx,
        onGetGems: Kx
      } = xx;
      const {
        t: hx
      } = (0, vx.J)(), Px = (0, Bx.usePremiumCurrencyBalance)(), Zx = hx("superBotXdTopUp:notEnoughCost", {
        cost: `${px}cost${px}`,
        balance: `${px}balance${px}`
      });
      return (0, Tx.jsx)(fx.l, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Tx.jsx)(Tx.Fragment, {
          children: Zx.split(px).map(((xx, Hx) => Hx % 2 === 0 ? xx : (0, Tx.jsx)(cx.c, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === xx ? Ex : Px
          }, xx)))
        }),
        footer: (0, Tx.jsxs)("div", {
          className: rx()("WorldCodeAiNotEnoughGemsButtons", null === Kx && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Kx && (0, Tx.jsx)(ox.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Hx,
            children: hx("general:ok")
          }), null !== Kx && (0, Tx.jsxs)(Tx.Fragment, {
            children: [(0, Tx.jsx)(ox.W, {
              padBack: !0,
              onClick: Hx,
              children: hx("general:cancel")
            }), (0, Tx.jsx)(ox.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Kx,
              children: (0, Tx.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Tx.jsx)(cx.f, {}), " ", hx("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  64862: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);