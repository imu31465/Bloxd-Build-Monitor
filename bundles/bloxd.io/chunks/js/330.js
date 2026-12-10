export const id = 330;
export const ids = [330];
export const modules = {
  53598: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      openSeasonPassRewardsCreditedPopup: () => Zr
    });
    var mr = or(1604),
      xr = or(1613),
      Vr = or(1425);

    function Zr(rr) {
      mr.NotificationProvider.showCustomPopup({
        body: Wr => (0, Vr.jsx)(xr.j, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Wr
          },
          children: (0, Vr.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: rr.map((rr => {
              let {
                name: Wr,
                amount: or
              } = rr;
              return (0, Vr.jsx)("li", {
                children: `+${or.toLocaleString()} ${Wr}`
              }, Wr)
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