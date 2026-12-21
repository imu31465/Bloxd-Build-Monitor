export const id = 412;
export const ids = [412];
export const modules = {
  66910: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      WorldCodeAiNotEnoughGems: () => Ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1528),
      wk = jk(4655),
      Tk = jk(1970),
      ck = jk(1833),
      yk = jk(4277),
      Uk = (jk(66903), jk(1413));
    const Ak = "\0";

    function Ck(kk) {
      let {
        gems: Rk,
        onCancel: jk,
        onGetGems: rk
      } = kk;
      const {
        t: Ck
      } = (0, Qk.D)(), Ek = (0, wk.usePremiumCurrencyBalance)(), Gk = Ck("superBotXdTopUp:notEnoughCost", {
        cost: `${Ak}cost${Ak}`,
        balance: `${Ak}balance${Ak}`
      });
      return (0, Uk.jsx)(ck.k, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Uk.jsx)(Uk.Fragment, {
          children: Gk.split(Ak).map(((kk, jk) => jk % 2 === 0 ? kk : (0, Uk.jsx)(yk.g, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === kk ? Rk : Ek
          }, kk)))
        }),
        footer: (0, Uk.jsxs)("div", {
          className: Yk()("WorldCodeAiNotEnoughGemsButtons", null === rk && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === rk && (0, Uk.jsx)(Tk.d, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: jk,
            children: Ck("general:ok")
          }), null !== rk && (0, Uk.jsxs)(Uk.Fragment, {
            children: [(0, Uk.jsx)(Tk.T, {
              padBack: !0,
              onClick: jk,
              children: Ck("general:cancel")
            }), (0, Uk.jsx)(Tk.j, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: rk,
              children: (0, Uk.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Uk.jsx)(yk.h, {}), " ", Ck("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66903: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);