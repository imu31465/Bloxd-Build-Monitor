export const id = 330;
export const ids = [330];
export const modules = {
  53609: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      openSeasonPassRewardsCreditedPopup: () => nf
    });
    var bf = If(1641),
      ef = If(1645),
      Lf = If(1474);

    function nf(ff) {
      bf.NotificationProvider.showCustomPopup({
        body: tf => (0, Lf.jsx)(ef.j, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: tf
          },
          children: (0, Lf.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ff.map((ff => {
              let {
                name: tf,
                amount: If
              } = ff;
              return (0, Lf.jsx)("li", {
                children: `+${If.toLocaleString()} ${tf}`
              }, tf)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);