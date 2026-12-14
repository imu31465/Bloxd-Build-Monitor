export const id = 358;
export const ids = [358];
export const modules = {
  54964: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      openSeasonPassRewardsCreditedPopup: () => Op
    });
    var Zp = gp(1840),
      Tp = gp(1844),
      zp = gp(1620);

    function Op(pp) {
      Zp.NotificationProvider.showCustomPopup({
        body: op => (0, zp.jsx)(Tp.i, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: op
          },
          children: (0, zp.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: pp.map((pp => {
              let {
                name: op,
                amount: gp
              } = pp;
              return (0, zp.jsx)("li", {
                children: `+${gp.toLocaleString()} ${op}`
              }, op)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);