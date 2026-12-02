export const id = 704;
export const ids = [704];
export const modules = {
  66809: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      WorldCodeAiOutOfUsage: () => kU
    });
    var qU = yU(1440),
      RU = yU(1799),
      DU = yU(2510),
      VU = yU(1548);

    function kU(UU) {
      let {
        onGetHyperRank: oU
      } = UU;
      const {
        t: yU
      } = (0, qU.J)();
      return (0, VU.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, VU.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${yU("homePage:hyperRank")} for more usage!`
        }), (0, VU.jsxs)(RU.s, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: oU,
          children: [(0, VU.jsx)(DU.c, {}), " ", yU("homePage:getHyperRank")]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);