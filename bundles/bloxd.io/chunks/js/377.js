export const id = 377;
export const ids = [377];
export const modules = {
  55412: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      openSeasonPassRewardsCreditedPopup: () => Ye
    });
    var Me = Ne(1834),
      qe = Ne(1838),
      ye = Ne(1411);

    function Ye(ee) {
      Me.NotificationProvider.showCustomPopup({
        body: Pe => (0, ye.jsx)(qe.m, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Pe
          },
          children: (0, ye.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ee.map((ee => {
              let {
                name: Pe,
                amount: Ne
              } = ee;
              return (0, ye.jsx)("li", {
                children: `+${Ne.toLocaleString()} ${Pe}`
              }, Pe)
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