export const id = 654;
export const ids = [654];
export const modules = {
  56417: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      openSeasonPassRewardsCreditedPopup: () => bs
    });
    var Ps = qs(1666),
      as = qs(1673),
      Ys = qs(1552);

    function bs(ss) {
      Ps.NotificationProvider.showCustomPopup({
        body: Ms => (0, Ys.jsx)(as.i, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Ms
          },
          children: (0, Ys.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ss.map((ss => {
              let {
                name: Ms,
                amount: qs
              } = ss;
              return (0, Ys.jsx)("li", {
                children: `+${qs.toLocaleString()} ${Ms}`
              }, Ms)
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