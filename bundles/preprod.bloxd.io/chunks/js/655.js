export const id = 655;
export const ids = [655];
export const modules = {
  56394: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      openSeasonPassRewardsCreditedPopup: () => eI
    });
    var WI = sI(1703),
      QI = sI(1710),
      TI = sI(1575);

    function eI(II) {
      WI.NotificationProvider.showCustomPopup({
        body: RI => (0, TI.jsx)(QI.k, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: RI
          },
          children: (0, TI.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: II.map((II => {
              let {
                name: RI,
                amount: sI
              } = II;
              return (0, TI.jsx)("li", {
                children: `+${sI.toLocaleString()} ${RI}`
              }, RI)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);