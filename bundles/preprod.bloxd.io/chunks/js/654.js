export const id = 654;
export const ids = [654];
export const modules = {
  56321: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      openSeasonPassRewardsCreditedPopup: () => uF
    });
    var KF = IF(1590),
      sF = IF(1598),
      AF = IF(1490);

    function uF(FF) {
      KF.NotificationProvider.showCustomPopup({
        body: cF => (0, AF.jsx)(sF.f, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: cF
          },
          children: (0, AF.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: FF.map((FF => {
              let {
                name: cF,
                amount: IF
              } = FF;
              return (0, AF.jsx)("li", {
                children: `+${IF.toLocaleString()} ${cF}`
              }, cF)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);