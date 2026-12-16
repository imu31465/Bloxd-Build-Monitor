export const id = 377;
export const ids = [377];
export const modules = {
  56497: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      openSeasonPassRewardsCreditedPopup: () => EI
    });
    var pI = iI(1857),
      rI = iI(1866),
      mI = iI(1453);

    function EI(II) {
      pI.NotificationProvider.showCustomPopup({
        body: JI => (0, mI.jsx)(rI.f, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: JI
          },
          children: (0, mI.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: II.map((II => {
              let {
                name: JI,
                amount: iI
              } = II;
              return (0, mI.jsx)("li", {
                children: `+${iI.toLocaleString()} ${JI}`
              }, JI)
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