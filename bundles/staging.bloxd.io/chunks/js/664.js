export const id = 664;
export const ids = [664];
export const modules = {
  57544: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      openSeasonPassRewardsCreditedPopup: () => SP
    });
    var AP = RP(1658),
      fP = RP(1664),
      sP = RP(1536);

    function SP(PP) {
      AP.NotificationProvider.showCustomPopup({
        body: JP => (0, sP.jsx)(fP.j, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: JP
          },
          children: (0, sP.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: PP.map((PP => {
              let {
                name: JP,
                amount: RP
              } = PP;
              return (0, sP.jsx)("li", {
                children: `+${RP.toLocaleString()} ${JP}`
              }, JP)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);