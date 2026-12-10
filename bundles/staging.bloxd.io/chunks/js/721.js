export const id = 721;
export const ids = [721];
export const modules = {
  68581: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      WorldCodeAiNotEnoughGems: () => dN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(4334),
      KN = eN(1797),
      HN = eN(1670),
      FN = eN(3964),
      fN = (eN(68574), eN(1521));
    const rN = "\0";

    function dN(NN) {
      let {
        gems: nN,
        onCancel: eN,
        onGetGems: tN
      } = NN;
      const {
        t: dN
      } = (0, VN.D)(), LN = (0, uN.usePremiumCurrencyBalance)(), BN = dN("superBotXdTopUp:notEnoughCost", {
        cost: `${rN}cost${rN}`,
        balance: `${rN}balance${rN}`
      });
      return (0, fN.jsx)(HN.i, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, fN.jsx)(fN.Fragment, {
          children: BN.split(rN).map(((NN, eN) => eN % 2 === 0 ? NN : (0, fN.jsx)(FN.e, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === NN ? nN : LN
          }, NN)))
        }),
        footer: (0, fN.jsxs)("div", {
          className: ON()("WorldCodeAiNotEnoughGemsButtons", null === tN && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === tN && (0, fN.jsx)(KN.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: eN,
            children: dN("general:ok")
          }), null !== tN && (0, fN.jsxs)(fN.Fragment, {
            children: [(0, fN.jsx)(KN.T, {
              padBack: !0,
              onClick: eN,
              children: dN("general:cancel")
            }), (0, fN.jsx)(KN.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: tN,
              children: (0, fN.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, fN.jsx)(FN.h, {}), " ", dN("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  68574: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);