export const id = 358;
export const ids = [358];
export const modules = {
  55154: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      openSeasonPassRewardsCreditedPopup: () => qY
    });
    var lY = bY(1776),
      HY = bY(1785),
      vY = bY(1418);

    function qY(YY) {
      lY.NotificationProvider.showCustomPopup({
        body: QY => (0, vY.jsx)(HY.h, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: QY
          },
          children: (0, vY.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: YY.map((YY => {
              let {
                name: QY,
                amount: bY
              } = YY;
              return (0, vY.jsx)("li", {
                children: `+${bY.toLocaleString()} ${QY}`
              }, QY)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);