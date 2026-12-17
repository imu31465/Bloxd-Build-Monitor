export const id = 374;
export const ids = [374];
export const modules = {
  55865: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      openSeasonPassRewardsCreditedPopup: () => IO
    });
    var TO = MO(1804),
      SO = MO(1809),
      HO = MO(1386);

    function IO(OO) {
      TO.NotificationProvider.showCustomPopup({
        body: DO => (0, HO.jsx)(SO.h, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: DO
          },
          children: (0, HO.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: OO.map((OO => {
              let {
                name: DO,
                amount: MO
              } = OO;
              return (0, HO.jsx)("li", {
                children: `+${MO.toLocaleString()} ${DO}`
              }, DO)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);