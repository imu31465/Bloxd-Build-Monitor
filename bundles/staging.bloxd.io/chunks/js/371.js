export const id = 371;
export const ids = [371];
export const modules = {
  55808: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      openSeasonPassRewardsCreditedPopup: () => xD
    });
    var kD = FD(1748),
      sD = FD(1755),
      UD = FD(1349);

    function xD(DD) {
      kD.NotificationProvider.showCustomPopup({
        body: JD => (0, UD.jsx)(sD.g, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: JD
          },
          children: (0, UD.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: DD.map((DD => {
              let {
                name: JD,
                amount: FD
              } = DD;
              return (0, UD.jsx)("li", {
                children: `+${FD.toLocaleString()} ${JD}`
              }, JD)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);