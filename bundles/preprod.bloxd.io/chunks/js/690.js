export const id = 690;
export const ids = [690];
export const modules = {
  65914: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      WorldCodeAiOutOfUsage: () => SV
    });
    var tV = PV(1338),
      pV = PV(1736),
      fV = PV(2448),
      IV = PV(1452);

    function SV(VV) {
      let {
        onGetHyperRank: XV
      } = VV;
      const {
        t: PV
      } = (0, tV.F)();
      return (0, IV.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, IV.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${PV("homePage:hyperRank")} for more usage!`
        }), (0, IV.jsxs)(pV.q, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: XV,
          children: [(0, IV.jsx)(fV.c, {}), " ", PV("homePage:getHyperRank")]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);