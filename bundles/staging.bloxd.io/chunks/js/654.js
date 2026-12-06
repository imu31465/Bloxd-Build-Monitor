export const id = 654;
export const ids = [654];
export const modules = {
  56389: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      openSeasonPassRewardsCreditedPopup: () => Ps
    });
    var ks = ts(1636),
      os = ts(1645),
      Es = ts(1516);

    function Ps(ss) {
      ks.NotificationProvider.showCustomPopup({
        body: Cs => (0, Es.jsx)(os.g, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Cs
          },
          children: (0, Es.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ss.map((ss => {
              let {
                name: Cs,
                amount: ts
              } = ss;
              return (0, Es.jsx)("li", {
                children: `+${ts.toLocaleString()} ${Cs}`
              }, Cs)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);