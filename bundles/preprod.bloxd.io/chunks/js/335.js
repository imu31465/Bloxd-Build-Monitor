export const id = 335;
export const ids = [335];
export const modules = {
  53796: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      openSeasonPassRewardsCreditedPopup: () => Bx
    });
    var Kx = Hx(1662),
      rx = Hx(1667),
      vx = Hx(1482);

    function Bx(xx) {
      Kx.NotificationProvider.showCustomPopup({
        body: Ex => (0, vx.jsx)(rx.l, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Ex
          },
          children: (0, vx.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: xx.map((xx => {
              let {
                name: Ex,
                amount: Hx
              } = xx;
              return (0, vx.jsx)("li", {
                children: `+${Hx.toLocaleString()} ${Ex}`
              }, Ex)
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