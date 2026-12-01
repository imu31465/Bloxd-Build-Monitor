export const id = 688;
export const ids = [688];
export const modules = {
  65545: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      WorldCodeAiOutOfUsage: () => br
    });
    var pr = tr(1317),
      sr = tr(1678),
      Kr = tr(2369),
      Cr = tr(1423);

    function br(rr) {
      let {
        onGetHyperRank: Lr
      } = rr;
      const {
        t: tr
      } = (0, pr.z)();
      return (0, Cr.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Cr.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${tr("homePage:hyperRank")} for more usage!`
        }), (0, Cr.jsxs)(sr.r, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: Lr,
          children: [(0, Cr.jsx)(Kr.c, {}), " ", tr("homePage:getHyperRank")]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);