export const id = 358;
export const ids = [358];
export const modules = {
  54808: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      openSeasonPassRewardsCreditedPopup: () => nO
    });
    var kO = EO(1631),
      LO = EO(1637),
      zO = EO(1265);

    function nO(OO) {
      kO.NotificationProvider.showCustomPopup({
        body: yO => (0, zO.jsx)(LO.g, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: yO
          },
          children: (0, zO.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: OO.map((OO => {
              let {
                name: yO,
                amount: EO
              } = OO;
              return (0, zO.jsx)("li", {
                children: `+${EO.toLocaleString()} ${yO}`
              }, yO)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);