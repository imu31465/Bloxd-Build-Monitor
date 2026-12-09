export const id = 664;
export const ids = [664];
export const modules = {
  57312: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      openSeasonPassRewardsCreditedPopup: () => Re
    });
    var le = je(1638),
      Me = je(1645),
      ae = je(1515);

    function Re(ee) {
      le.NotificationProvider.showCustomPopup({
        body: Qe => (0, ae.jsx)(Me.i, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Qe
          },
          children: (0, ae.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ee.map((ee => {
              let {
                name: Qe,
                amount: je
              } = ee;
              return (0, ae.jsx)("li", {
                children: `+${je.toLocaleString()} ${Qe}`
              }, Qe)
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