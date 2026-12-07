export const id = 715;
export const ids = [715];
export const modules = {
  67662: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      WorldCodeAiNotEnoughGems: () => ax
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(4191),
      Fx = gx(1770),
      fx = gx(1656),
      zx = gx(3840),
      kx = (gx(67656), gx(1526));
    const sx = "\0";

    function ax(xx) {
      let {
        gems: px,
        onCancel: gx,
        onGetGems: Zx
      } = xx;
      const {
        t: ax
      } = (0, Ux.D)(), wx = (0, bx.usePremiumCurrencyBalance)(), Nx = ax("superBotXdTopUp:notEnoughCost", {
        cost: `${sx}cost${sx}`,
        balance: `${sx}balance${sx}`
      });
      return (0, kx.jsx)(fx.h, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, kx.jsx)(kx.Fragment, {
          children: Nx.split(sx).map(((xx, gx) => gx % 2 === 0 ? xx : (0, kx.jsx)(zx.d, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === xx ? px : wx
          }, xx)))
        }),
        footer: (0, kx.jsxs)("div", {
          className: Px()("WorldCodeAiNotEnoughGemsButtons", null === Zx && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Zx && (0, kx.jsx)(Fx.g, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: gx,
            children: ax("general:ok")
          }), null !== Zx && (0, kx.jsxs)(kx.Fragment, {
            children: [(0, kx.jsx)(Fx.L, {
              padBack: !0,
              onClick: gx,
              children: ax("general:cancel")
            }), (0, kx.jsx)(Fx.p, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Zx,
              children: (0, kx.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, kx.jsx)(zx.g, {}), " ", ax("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67656: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);