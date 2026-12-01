export const id = 635;
export const ids = [635];
export const modules = {
  55157: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      openSeasonPassRewardsCreditedPopup: () => Ne
    });
    var Be = Pe(1605),
      fe = Pe(1612),
      Ee = Pe(1456);

    function Ne(ee) {
      Be.NotificationProvider.showCustomPopup({
        body: Me => (0, Ee.jsx)(fe.j, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Me
          },
          children: (0, Ee.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ee.map((ee => {
              let {
                name: Me,
                amount: Pe
              } = ee;
              return (0, Ee.jsx)("li", {
                children: `+${Pe.toLocaleString()} ${Me}`
              }, Me)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);