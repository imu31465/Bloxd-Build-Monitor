export const id = 668;
export const ids = [668];
export const modules = {
  57371: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      openSeasonPassRewardsCreditedPopup: () => Es
    });
    var us = Gs(1618),
      ns = Gs(1622),
      cs = Gs(1481);

    function Es(ss) {
      us.NotificationProvider.showCustomPopup({
        body: ws => (0, cs.jsx)(ns.g, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: ws
          },
          children: (0, cs.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ss.map((ss => {
              let {
                name: ws,
                amount: Gs
              } = ss;
              return (0, cs.jsx)("li", {
                children: `+${Gs.toLocaleString()} ${ws}`
              }, ws)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);