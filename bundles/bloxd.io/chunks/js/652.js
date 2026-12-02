export const id = 652;
export const ids = [652];
export const modules = {
  55936: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      openSeasonPassRewardsCreditedPopup: () => VU
    });
    var qU = yU(1687),
      RU = yU(1691),
      DU = yU(1548);

    function VU(UU) {
      qU.NotificationProvider.showCustomPopup({
        body: oU => (0, DU.jsx)(RU.g, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: oU
          },
          children: (0, DU.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: UU.map((UU => {
              let {
                name: oU,
                amount: yU
              } = UU;
              return (0, DU.jsx)("li", {
                children: `+${yU.toLocaleString()} ${oU}`
              }, oU)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);