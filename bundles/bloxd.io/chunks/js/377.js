export const id = 377;
export const ids = [377];
export const modules = {
  55672: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      openSeasonPassRewardsCreditedPopup: () => wk
    });
    var rk = jk(1828),
      Yk = jk(1833),
      Qk = jk(1413);

    function wk(kk) {
      rk.NotificationProvider.showCustomPopup({
        body: Rk => (0, Qk.jsx)(Yk.k, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Rk
          },
          children: (0, Qk.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: kk.map((kk => {
              let {
                name: Rk,
                amount: jk
              } = kk;
              return (0, Qk.jsx)("li", {
                children: `+${jk.toLocaleString()} ${Rk}`
              }, Rk)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);