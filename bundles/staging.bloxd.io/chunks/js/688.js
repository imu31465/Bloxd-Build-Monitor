export const id = 688;
export const ids = [688];
export const modules = {
  66047: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      WorldCodeAiOutOfUsage: () => Qe
    });
    var Be = Pe(1355),
      fe = Pe(1702),
      Ee = Pe(2381),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        onGetHyperRank: Me
      } = ee;
      const {
        t: Pe
      } = (0, Be.A)();
      return (0, Ne.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Ne.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${Pe("homePage:hyperRank")} for more usage!`
        }), (0, Ne.jsxs)(fe.y, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: Me,
          children: [(0, Ne.jsx)(Ee.c, {}), " ", Pe("homePage:getHyperRank")]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);