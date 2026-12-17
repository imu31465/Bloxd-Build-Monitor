export const id = 374;
export const ids = [374];
export const modules = {
  56110: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      openSeasonPassRewardsCreditedPopup: () => pU
    });
    var nU = eU(1853),
      FU = eU(1858),
      OU = eU(1435);

    function pU(UU) {
      nU.NotificationProvider.showCustomPopup({
        body: jU => (0, OU.jsx)(FU.n, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: jU
          },
          children: (0, OU.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: UU.map((UU => {
              let {
                name: jU,
                amount: eU
              } = UU;
              return (0, OU.jsx)("li", {
                children: `+${eU.toLocaleString()} ${jU}`
              }, jU)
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