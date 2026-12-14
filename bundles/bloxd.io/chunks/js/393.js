export const id = 393;
export const ids = [393];
export const modules = {
  66344: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      WorldCodeAiNotEnoughGems: () => fY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1517),
      qY = bY(4492),
      BY = bY(1900),
      VY = bY(1785),
      yY = bY(4120),
      pY = (bY(66337), bY(1418));
    const ZY = "\0";

    function fY(YY) {
      let {
        gems: QY,
        onCancel: bY,
        onGetGems: lY
      } = YY;
      const {
        t: fY
      } = (0, vY.B)(), CY = (0, qY.usePremiumCurrencyBalance)(), oY = fY("superBotXdTopUp:notEnoughCost", {
        cost: `${ZY}cost${ZY}`,
        balance: `${ZY}balance${ZY}`
      });
      return (0, pY.jsx)(VY.h, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, pY.jsx)(pY.Fragment, {
          children: oY.split(ZY).map(((YY, bY) => bY % 2 === 0 ? YY : (0, pY.jsx)(yY.c, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === YY ? QY : CY
          }, YY)))
        }),
        footer: (0, pY.jsxs)("div", {
          className: HY()("WorldCodeAiNotEnoughGemsButtons", null === lY && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === lY && (0, pY.jsx)(BY.e, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: bY,
            children: fY("general:ok")
          }), null !== lY && (0, pY.jsxs)(pY.Fragment, {
            children: [(0, pY.jsx)(BY.R, {
              padBack: !0,
              onClick: bY,
              children: fY("general:cancel")
            }), (0, pY.jsx)(BY.n, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: lY,
              children: (0, pY.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, pY.jsx)(yY.g, {}), " ", fY("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66337: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);