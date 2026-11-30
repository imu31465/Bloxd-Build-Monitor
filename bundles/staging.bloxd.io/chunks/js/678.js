export const id = 678;
export const ids = [678];
export const modules = {
  65181: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      WorldCodeAiOutOfUsage: () => ls
    });
    var Ts = fs(1260),
      ws = fs(3108),
      Ds = fs(1602),
      Ks = fs(1357);

    function ls(ss) {
      let {
        onGetSuperRank: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ts.D)(), ls = (0, ws.v)(Date.now()), Fs = fs(ls.nameKey);
      return (0, Ks.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Ks.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: `You don't have any Super Bot.xd usage left - use Bot.xd or get ${Fs} for more usage!`
        }), (0, Ks.jsx)(Ds.o, {
          className: "WorldCodeAiOutOfUsageButton",
          onClick: Qs,
          children: fs(ls.getKey)
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);