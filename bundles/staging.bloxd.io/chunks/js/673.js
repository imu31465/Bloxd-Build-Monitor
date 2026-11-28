export const id = 673;
export const ids = [673];
export const modules = {
  64685: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      WorldCodeAiOutOfUsage: () => Dt
    });
    var dt = bt(1204),
      qt = bt(3223),
      Kt = bt(1545),
      Wt = bt(1317);

    function Dt(tt) {
      let {
        onGetSuperRank: jt
      } = tt;
      const {
        t: bt
      } = (0, dt.J)(), Dt = (0, qt.p)(Date.now()), Qt = bt(Dt.nameKey);
      return (0, Wt.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Wt.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${Qt} for more usage!`
        }), (0, Wt.jsx)(Kt.q, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: jt,
          children: bt(Dt.getKey)
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);