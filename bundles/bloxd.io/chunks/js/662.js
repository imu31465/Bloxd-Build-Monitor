export const id = 662;
export const ids = [662];
export const modules = {
  56929: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      openSeasonPassRewardsCreditedPopup: () => bx
    });
    var Zx = gx(1648),
      Px = gx(1656),
      Ux = gx(1526);

    function bx(xx) {
      Zx.NotificationProvider.showCustomPopup({
        body: px => (0, Ux.jsx)(Px.h, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: px
          },
          children: (0, Ux.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: xx.map((xx => {
              let {
                name: px,
                amount: gx
              } = xx;
              return (0, Ux.jsx)("li", {
                children: `+${gx.toLocaleString()} ${px}`
              }, px)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);