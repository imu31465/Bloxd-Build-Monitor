export const id = 673;
export const ids = [673];
export const modules = {
  64913: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      WorldCodeAiOutOfUsage: () => PJ
    });
    var eJ = cJ(1201),
      sJ = cJ(3334),
      nJ = cJ(1536),
      WJ = cJ(1317);

    function PJ(JJ) {
      let {
        onGetSuperRank: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, eJ.y)(), PJ = (0, sJ.w)(Date.now()), xJ = cJ(PJ.nameKey);
      return (0, WJ.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, WJ.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${xJ} for more usage!`
        }), (0, WJ.jsx)(nJ.o, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: ZJ,
          children: cJ(PJ.getKey)
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);