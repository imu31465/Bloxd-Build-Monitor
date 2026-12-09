export const id = 668;
export const ids = [668];
export const modules = {
  57667: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      openSeasonPassRewardsCreditedPopup: () => bt
    });
    var Lt = ht(1631),
      Rt = ht(1640),
      At = ht(1504);

    function bt(tt) {
      Lt.NotificationProvider.showCustomPopup({
        body: pt => (0, At.jsx)(Rt.k, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: pt
          },
          children: (0, At.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: tt.map((tt => {
              let {
                name: pt,
                amount: ht
              } = tt;
              return (0, At.jsx)("li", {
                children: `+${ht.toLocaleString()} ${pt}`
              }, pt)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);