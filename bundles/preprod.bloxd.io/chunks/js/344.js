export const id = 344;
export const ids = [344];
export const modules = {
  53744: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      openSeasonPassRewardsCreditedPopup: () => xT
    });
    var dT = NT(1720),
      yT = NT(1725),
      rT = NT(1513);

    function xT(TT) {
      dT.NotificationProvider.showCustomPopup({
        body: wT => (0, rT.jsx)(yT.g, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: wT
          },
          children: (0, rT.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: TT.map((TT => {
              let {
                name: wT,
                amount: NT
              } = TT;
              return (0, rT.jsx)("li", {
                children: `+${NT.toLocaleString()} ${wT}`
              }, wT)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);