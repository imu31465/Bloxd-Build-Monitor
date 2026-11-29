export const id = 673;
export const ids = [673];
export const modules = {
  64810: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      WorldCodeAiOutOfUsage: () => oX
    });
    var fX = CX(1275),
      aX = CX(3326),
      nX = CX(1590),
      AX = CX(1373);

    function oX(XX) {
      let {
        onGetSuperRank: RX
      } = XX;
      const {
        t: CX
      } = (0, fX.E)(), oX = (0, aX.p)(Date.now()), iX = CX(oX.nameKey);
      return (0, AX.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, AX.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${iX} for more usage!`
        }), (0, AX.jsx)(nX.n, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: RX,
          children: CX(oX.getKey)
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);