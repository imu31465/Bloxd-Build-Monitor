export const id = 393;
export const ids = [393];
export const modules = {
  65905: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      WorldCodeAiNotEnoughGems: () => VO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1358),
      nO = EO(4374),
      dO = EO(1768),
      BO = EO(1637),
      HO = EO(4038),
      QO = (EO(65898), EO(1265));
    const hO = "\0";

    function VO(OO) {
      let {
        gems: yO,
        onCancel: EO,
        onGetGems: kO
      } = OO;
      const {
        t: VO
      } = (0, zO.B)(), tO = (0, nO.usePremiumCurrencyBalance)(), gO = VO("superBotXdTopUp:notEnoughCost", {
        cost: `${hO}cost${hO}`,
        balance: `${hO}balance${hO}`
      });
      return (0, QO.jsx)(BO.g, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, QO.jsx)(QO.Fragment, {
          children: gO.split(hO).map(((OO, EO) => EO % 2 === 0 ? OO : (0, QO.jsx)(HO.b, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === OO ? yO : tO
          }, OO)))
        }),
        footer: (0, QO.jsxs)("div", {
          className: LO()("WorldCodeAiNotEnoughGemsButtons", null === kO && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === kO && (0, QO.jsx)(dO.d, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: EO,
            children: VO("general:ok")
          }), null !== kO && (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsx)(dO.N, {
              padBack: !0,
              onClick: EO,
              children: VO("general:cancel")
            }), (0, QO.jsx)(dO.j, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: kO,
              children: (0, QO.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, QO.jsx)(HO.d, {}), " ", VO("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  65898: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);