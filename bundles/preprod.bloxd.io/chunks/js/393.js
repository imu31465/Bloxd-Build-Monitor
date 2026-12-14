export const id = 393;
export const ids = [393];
export const modules = {
  66054: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      WorldCodeAiNotEnoughGems: () => bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1521),
      Op = gp(4544),
      Dp = gp(1954),
      ap = gp(1844),
      Bp = gp(4208),
      Ip = (gp(66045), gp(1620));
    const lp = "\0";

    function bp(pp) {
      let {
        gems: op,
        onCancel: gp,
        onGetGems: Zp
      } = pp;
      const {
        t: bp
      } = (0, zp.D)(), jp = (0, Op.usePremiumCurrencyBalance)(), qp = bp("superBotXdTopUp:notEnoughCost", {
        cost: `${lp}cost${lp}`,
        balance: `${lp}balance${lp}`
      });
      return (0, Ip.jsx)(ap.i, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Ip.jsx)(Ip.Fragment, {
          children: qp.split(lp).map(((pp, gp) => gp % 2 === 0 ? pp : (0, Ip.jsx)(Bp.b, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === pp ? op : jp
          }, pp)))
        }),
        footer: (0, Ip.jsxs)("div", {
          className: Tp()("WorldCodeAiNotEnoughGemsButtons", null === Zp && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Zp && (0, Ip.jsx)(Dp.d, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: gp,
            children: bp("general:ok")
          }), null !== Zp && (0, Ip.jsxs)(Ip.Fragment, {
            children: [(0, Ip.jsx)(Dp.T, {
              padBack: !0,
              onClick: gp,
              children: bp("general:cancel")
            }), (0, Ip.jsx)(Dp.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Zp,
              children: (0, Ip.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Ip.jsx)(Bp.e, {}), " ", bp("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66045: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);