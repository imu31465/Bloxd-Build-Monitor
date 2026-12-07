export const id = 662;
export const ids = [662];
export const modules = {
  57120: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      openSeasonPassRewardsCreditedPopup: () => Sb
    });
    var Yb = Qb(1694),
      Vb = Qb(1702),
      Hb = Qb(1569);

    function Sb(bb) {
      Yb.NotificationProvider.showCustomPopup({
        body: Lb => (0, Hb.jsx)(Vb.g, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Lb
          },
          children: (0, Hb.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: bb.map((bb => {
              let {
                name: Lb,
                amount: Qb
              } = bb;
              return (0, Hb.jsx)("li", {
                children: `+${Qb.toLocaleString()} ${Lb}`
              }, Lb)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);