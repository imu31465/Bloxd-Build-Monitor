export const id = 636;
export const ids = [636];
export const modules = {
  54786: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      openSeasonPassRewardsCreditedPopup: () => Cr
    });
    var pr = tr(1583),
      sr = tr(1589),
      Kr = tr(1423);

    function Cr(rr) {
      pr.NotificationProvider.showCustomPopup({
        body: Lr => (0, Kr.jsx)(sr.e, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Lr
          },
          children: (0, Kr.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: rr.map((rr => {
              let {
                name: Lr,
                amount: tr
              } = rr;
              return (0, Kr.jsx)("li", {
                children: `+${tr.toLocaleString()} ${Lr}`
              }, Lr)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);