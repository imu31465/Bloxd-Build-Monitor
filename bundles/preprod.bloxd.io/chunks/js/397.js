export const id = 397;
export const ids = [397];
export const modules = {
  66983: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      WorldCodeAiNotEnoughGems: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1510),
      wk = Ck(5246),
      ik = Ck(2007),
      Gk = Ck(1876),
      Vk = Ck(4702),
      Yk = (Ck(66976), Ck(1402));
    const dk = "\0";

    function uk(kk) {
      let {
        gems: ek,
        onCancel: Ck,
        onGetGems: Xk
      } = kk;
      const {
        t: uk
      } = (0, Tk.D)(), Kk = (0, wk.usePremiumCurrencyBalance)(), Qk = uk("superBotXdTopUp:notEnoughCost", {
        cost: `${dk}cost${dk}`,
        balance: `${dk}balance${dk}`
      });
      return (0, Yk.jsx)(Gk.n, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Yk.jsx)(Yk.Fragment, {
          children: Qk.split(dk).map(((kk, Ck) => Ck % 2 === 0 ? kk : (0, Yk.jsx)(Vk.e, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === kk ? ek : Kk
          }, kk)))
        }),
        footer: (0, Yk.jsxs)("div", {
          className: Sk()("WorldCodeAiNotEnoughGemsButtons", null === Xk && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Xk && (0, Yk.jsx)(ik.d, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Ck,
            children: uk("general:ok")
          }), null !== Xk && (0, Yk.jsxs)(Yk.Fragment, {
            children: [(0, Yk.jsx)(ik.S, {
              padBack: !0,
              onClick: Ck,
              children: uk("general:cancel")
            }), (0, Yk.jsx)(ik.i, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Xk,
              children: (0, Yk.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Yk.jsx)(Vk.f, {}), " ", uk("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66976: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);