export const id = 377;
export const ids = [377];
export const modules = {
  55775: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      openSeasonPassRewardsCreditedPopup: () => jw
    });
    var Fw = Uw(1813),
      Dw = Uw(1817),
      uw = Uw(1428);

    function jw(ww) {
      Fw.NotificationProvider.showCustomPopup({
        body: Pw => (0, uw.jsx)(Dw.g, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Pw
          },
          children: (0, uw.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ww.map((ww => {
              let {
                name: Pw,
                amount: Uw
              } = ww;
              return (0, uw.jsx)("li", {
                children: `+${Uw.toLocaleString()} ${Pw}`
              }, Pw)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);