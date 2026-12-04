export const id = 655;
export const ids = [655];
export const modules = {
  56404: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      openSeasonPassRewardsCreditedPopup: () => Ys
    });
    var fs = xs(1636),
      Bs = xs(1644),
      Gs = xs(1518);

    function Ys(ss) {
      fs.NotificationProvider.showCustomPopup({
        body: ds => (0, Gs.jsx)(Bs.h, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: ds
          },
          children: (0, Gs.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ss.map((ss => {
              let {
                name: ds,
                amount: xs
              } = ss;
              return (0, Gs.jsx)("li", {
                children: `+${xs.toLocaleString()} ${ds}`
              }, ds)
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