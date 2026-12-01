export const id = 688;
export const ids = [688];
export const modules = {
  65747: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      WorldCodeAiOutOfUsage: () => tF
    });
    var HF = pF(1314),
      oF = pF(1665),
      vF = pF(2301),
      WF = pF(1429);

    function tF(FF) {
      let {
        onGetHyperRank: jF
      } = FF;
      const {
        t: pF
      } = (0, HF.C)();
      return (0, WF.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, WF.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${pF("homePage:hyperRank")} for more usage!`
        }), (0, WF.jsxs)(oF.q, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: jF,
          children: [(0, WF.jsx)(vF.e, {}), " ", pF("homePage:getHyperRank")]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);