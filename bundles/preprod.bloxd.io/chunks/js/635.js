export const id = 635;
export const ids = [635];
export const modules = {
  54883: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      openSeasonPassRewardsCreditedPopup: () => WF
    });
    var HF = pF(1571),
      oF = pF(1579),
      vF = pF(1429);

    function WF(FF) {
      HF.NotificationProvider.showCustomPopup({
        body: jF => (0, vF.jsx)(oF.f, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: jF
          },
          children: (0, vF.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: FF.map((FF => {
              let {
                name: jF,
                amount: pF
              } = FF;
              return (0, vF.jsx)("li", {
                children: `+${pF.toLocaleString()} ${jF}`
              }, jF)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);