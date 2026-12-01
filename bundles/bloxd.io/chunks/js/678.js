export const id = 678;
export const ids = [678];
export const modules = {
  65514: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      WorldCodeAiOutOfUsage: () => Jx
    });
    var rx = Ox(1360),
      Kx = Ox(3269),
      hx = Ox(1778),
      cx = Ox(1484);

    function Jx(xx) {
      let {
        onGetSuperRank: Hx
      } = xx;
      const {
        t: Ox
      } = (0, rx.D)(), Jx = (0, Kx.o)(Date.now()), tx = Ox(Jx.nameKey);
      return (0, cx.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, cx.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${tx} for more usage!`
        }), (0, cx.jsx)(hx.l, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: Hx,
          children: Ox(Jx.getKey)
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);