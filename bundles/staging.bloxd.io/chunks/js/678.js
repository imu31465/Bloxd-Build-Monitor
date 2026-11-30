export const id = 678;
export const ids = [678];
export const modules = {
  65094: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      WorldCodeAiOutOfUsage: () => KC
    });
    var oC = lC(1312),
      aC = lC(3221),
      PC = lC(1700),
      AC = lC(1431);

    function KC(CC) {
      let {
        onGetSuperRank: DC
      } = CC;
      const {
        t: lC
      } = (0, oC.E)(), KC = (0, aC.r)(Date.now()), LC = lC(KC.nameKey);
      return (0, AC.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, AC.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${LC} for more usage!`
        }), (0, AC.jsx)(PC.k, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: DC,
          children: lC(KC.getKey)
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);