export const id = 655;
export const ids = [655];
export const modules = {
  56577: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      openSeasonPassRewardsCreditedPopup: () => pU
    });
    var tU = FU(1667),
      aU = FU(1670),
      gU = FU(1548);

    function pU(UU) {
      tU.NotificationProvider.showCustomPopup({
        body: uU => (0, gU.jsx)(aU.j, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: uU
          },
          children: (0, gU.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: UU.map((UU => {
              let {
                name: uU,
                amount: FU
              } = UU;
              return (0, gU.jsx)("li", {
                children: `+${FU.toLocaleString()} ${uU}`
              }, uU)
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